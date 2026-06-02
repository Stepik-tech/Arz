"use client";

import React, { useState } from "react";

export default function PageSettings() {
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [telemetry, setTelemetry] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [username, setUsername] = useState("Дмитрий");
  const [email, setEmail] = useState("lover.of.lua@mail.ru");

  const [gtaPath, setGtaPath] = useState("C:\\\\Games\\\\GTA San Andreas");
  const [moonloaderPath, setMoonloaderPath] = useState("C:\\\\Games\\\\GTA San Andreas\\\\moonloader");
  const [outputPath, setOutputPath] = useState("C:\\\\Users\\\\Developer\\\\Desktop\\\\ExtractedAssets");

  const inputStyle: React.CSSProperties = {
    background: "#0D0D0F",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "6px",
    padding: "9px 12px",
    fontSize: "14px",
    color: "#E4E2E0",
    width: "100%",
    fontFamily: "inherit",
    outline: "none",
    transition: "border-color 150ms ease"
  };

  const Toggle = ({ on, onToggle }: { on: boolean; onToggle: () => void }) => (
    <div className={`toggle-track${on ? " on" : ""}`} onClick={onToggle}>
      <div className="toggle-thumb" />
    </div>
  );

  return (
    <div className="page-enter">
      {/* Profile */}
      <div className="card section-gap">
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "18px" }}>Учетная запись</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "18px" }}>
          <div>
            <label style={{ fontSize: "11px", color: "#6B6865", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: "6px" }}>
              ИМЯ ПОЛЬЗОВАТЕЛЯ
            </label>
            <input
              style={inputStyle}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label style={{ fontSize: "11px", color: "#6B6865", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: "6px" }}>
              EMAIL АДРЕС
            </label>
            <input
              type="email"
              style={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <button className="btn-primary" style={{ alignSelf: "flex-start" }} onClick={() => alert("Данные профиля успешно изменены!")}>Сохранить изменения</button>
      </div>

      {/* GTA Paths Config Sync */}
      <div className="card section-gap">
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "18px" }}>Директории софта (Electron Sync)</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "18px" }}>
          <div>
            <label style={{ fontSize: "11px", color: "#6B6865", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: "6px" }}>
              GTA SAN ANDREAS PATH
            </label>
            <input
              style={inputStyle}
              value={gtaPath}
              onChange={(e) => setGtaPath(e.target.value)}
            />
          </div>
          <div>
            <label style={{ fontSize: "11px", color: "#6B6865", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: "6px" }}>
              MOONLOADER PATH
            </label>
            <input
              style={inputStyle}
              value={moonloaderPath}
              onChange={(e) => setMoonloaderPath(e.target.value)}
            />
          </div>
        </div>
        <div style={{ marginBottom: "18px" }}>
          <label style={{ fontSize: "11px", color: "#6B6865", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: "6px" }}>
            OUTPUT EXPORT DIRECTORY
          </label>
          <input
            style={inputStyle}
            value={outputPath}
            onChange={(e) => setOutputPath(e.target.value)}
          />
        </div>
        <button className="btn-primary" style={{ alignSelf: "flex-start" }} onClick={() => alert("Конфигурация путей софта успешно обновлена!")}>Синхронизировать пути</button>
      </div>

      {/* Preferences */}
      <div className="card section-gap">
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "18px" }}>Настройки софта</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {[
            { label: "Автообновление утилиты", sub: "Автоматически проверять и скачивать патчи при запуске", on: autoUpdate, toggle: () => setAutoUpdate(v => !v) },
            { label: "Внутриигровые уведомления", sub: "Показывать статус дампа и ошибки логов прямо в чате SA-MP", on: notifications, toggle: () => setNotifications(v => !v) },
            { label: "Анонимная телеметрия", sub: "Помогать улучшать алгоритм декомпиляции (без передачи PII данных)", on: telemetry, toggle: () => setTelemetry(v => !v) },
            { label: "Двухфакторная аутентификация (2FA)", sub: "Требовать OTP код при запуске софта на новом ПК", on: twoFactor, toggle: () => setTwoFactor(v => !v) }
          ].map((item, i, arr) => (
            <div
              key={item.label}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 0",
                borderBottom: i < arr.length - 1 ? "1px solid #1E1C1A" : "none"
              }}
            >
              <div>
                <div style={{ fontSize: "14px", color: "#E4E2E0", fontWeight: 500, marginBottom: "2px" }}>{item.label}</div>
                <div style={{ fontSize: "12px", color: "#6B6865" }}>{item.sub}</div>
              </div>
              <Toggle on={item.on} onToggle={item.toggle} />
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="card" style={{ borderTop: "2px solid rgba(200, 99, 91, 0.15)" }}>
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "4px" }}>Опасная зона</div>
        <div style={{ fontSize: "13px", color: "#8C8986", marginBottom: "18px" }}>Необратимые действия с вашим лицензионным аккаунтом.</div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button className="btn-danger" style={{ border: "1px solid rgba(200,99,91,0.2)", borderRadius: "6px" }} onClick={() => alert("Все подключенные сессии ПК успешно деактивированы!")}>
            Сбросить все сессии ПК
          </button>
          <button className="btn-danger" style={{ border: "1px solid rgba(200,99,91,0.2)", borderRadius: "6px" }} onClick={() => alert("Запрос на удаление аккаунта принят.")}>
            Удалить аккаунт
          </button>
        </div>
      </div>
    </div>
  );
}
