"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollStoryProps {
  activeStep: number;
}

interface LogLine {
  text: string;
  type: "white" | "cyan" | "green" | "yellow";
}

const terminalData: LogLine[] = [
  { text: "arizona-extractor --inject", type: "white" },
  { text: "[INIT] Инициализация USB инжектора...", type: "cyan" },
  { text: "[OK] Процесс gta_sa.exe успешно перехвачен", type: "green" },
  { text: "[MEM] Сканирование виртуальной памяти...", type: "cyan" },
  { text: "-> Обнаружен сегмент MoonLoader", type: "yellow" },
  { text: "-> Декомпиляция основного LUA блока...", type: "cyan" },
  { text: "-> Извлечено: main_arizona.lua (14KB)", type: "green" },
  { text: "-> Извлечено: render_hud.lua (22KB)", type: "green" },
  { text: "[DUMP] Считывание базы текстур и моделей...", type: "cyan" },
  { text: "-> Извлечено: skin_101.dff (3D-модель)", type: "green" },
  { text: "-> Извлечено: infernus.txd (Текстура)", type: "green" },
  { text: "-> Извлечено: vehicle_audio.wav (Звук)", type: "green" },
  { text: "[SUCCESS] Успешно экспортировано 1,420 файлов!", type: "green" },
  { text: "[SUCCESS] Все ресурсы сохранены в директорию output/", type: "yellow" }
];

export default function ScrollStory({ activeStep }: ScrollStoryProps) {
  const [logs, setLogs] = useState<LogLine[]>([]);
  const logIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const logIndexRef = useRef<number>(0);

  const stopTerminalLogs = () => {
    if (logIntervalRef.current) {
      clearInterval(logIntervalRef.current);
      logIntervalRef.current = null;
    }
  };

  const startTerminalLogs = () => {
    stopTerminalLogs();
    setLogs([]);
    logIndexRef.current = 0;

    logIntervalRef.current = setInterval(() => {
      if (logIndexRef.current < terminalData.length) {
        const nextLog = terminalData[logIndexRef.current];
        setLogs((prev) => {
          const updated = [...prev, nextLog];
          if (updated.length > 5) updated.shift();
          return updated;
        });
        logIndexRef.current++;
      } else {
        setLogs([]);
        logIndexRef.current = 0;
      }
    }, 550);
  };

  useEffect(() => {
    if (activeStep === 3) {
      startTerminalLogs();
    } else {
      stopTerminalLogs();
      setLogs([]);
    }
    return () => stopTerminalLogs();
  }, [activeStep]);

  const pose3Offset = 450; // ✅ правильное смещение вниз

  return (
    <div className="sticky top-[120px] w-full flex justify-center">
      <div
        className="relative overflow-visible"
        style={{
          width: "500px",
          height: "500px",
          maxWidth: "100%"
        }}
      >
        {/* POSE 1 */}
        <img
          src="/images/pose1.png"
          className="absolute top-0 left-0 w-full h-full object-contain will-change-[opacity]"
          style={{
            opacity: activeStep === 0 || activeStep === 1 ? 1 : 0,
            zIndex: 2,
            transition:
              "opacity 0.85s cubic-bezier(0.25, 1, 0.5, 1)"
          }}
        />

        {/* POSE 2 */}
        <img
          src="/images/pose2.png"
          className="absolute top-0 left-0 w-full h-full object-contain will-change-[opacity]"
          style={{
            opacity: activeStep === 2 ? 1 : 0,
            zIndex: 2,
            transition:
              "opacity 0.85s cubic-bezier(0.25, 1, 0.5, 1)"
          }}
        />

        {/* POSE 3 */}
        <img
          src="/images/pose3.png"
          className="absolute top-0 left-0 w-full h-full object-contain will-change-[opacity]"
          style={{
            opacity: activeStep === 3 ? 1 : 0,
            zIndex: 2,
            transform: `translateY(${pose3Offset}px)`,
            transition:
              "opacity 0.85s cubic-bezier(0.25, 1, 0.5, 1)"
          }}
        />

        {/* ✅ FLASH USB LED — STEP 1 */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "22.3%",
            left: "59.2%",
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            background: "#7C5CFC",
            filter: "blur(4px)",
            opacity: activeStep === 1 ? 1 : 0,
            animation:
              activeStep === 1
                ? "pulseGlow 1.2s infinite ease-in-out"
                : "none",
            transition: "opacity 0.4s ease"
          }}
        />

        {/* TERMINAL */}
        <div
          style={{
            position: "absolute",
            bottom: `${24 - pose3Offset}px`,
            left: "-20px",
            width: "260px",
            height: "150px",
            zIndex: 10,
            opacity: activeStep === 3 ? 1 : 0,
            transform:
              activeStep === 3
                ? "translateY(0) scale(1)"
                : "translateY(15px) scale(0.95)",
            transition:
              "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)"
          }}
          className="bg-[#13161D]/85 backdrop-blur-md border border-[#1E2028] rounded-xl shadow-2xl flex flex-col overflow-hidden pointer-events-none"
        >
          <div className="h-7 bg-white/[0.03] border-b border-white/[0.05] flex items-center px-3 relative">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#ff5f56]" />
              <div className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
              <div className="w-2 h-2 rounded-full bg-[#27c93f]" />
            </div>
            <div className="absolute w-full text-center font-mono text-[9px] text-[#8B8D94] left-0">
              zsh — extractor — 80×24
            </div>
          </div>

          <div className="flex-1 p-3 font-mono text-[10px] flex flex-col gap-1 leading-normal overflow-hidden">
            {logs.map((log, idx) => (
              <div
                key={idx}
                className={`truncate ${
                  log.type === "green"
                    ? "text-[#3ECF8E]"
                    : log.type === "yellow"
                    ? "text-[#fbbf24]"
                    : log.type === "cyan"
                    ? "text-[#38bdf8]"
                    : "text-[#EDEDEF]"
                }`}
              >
                {`> ${log.text}`}
              </div>
            ))}
          </div>
        </div>

        {/* KEYFRAMES */}
        <style jsx global>{`
          @keyframes pulseGlow {
            0% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.4); opacity: 1; }
            100% { transform: scale(1); opacity: 0.8; }
          }
        `}</style>

      </div>
    </div>
  );
}