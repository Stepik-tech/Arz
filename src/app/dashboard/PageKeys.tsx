"use client";

import React, { useState } from "react";
import { IcCopy, IcCheck, IcWarning } from "./Icons";
import ModalConfirm from "./ModalConfirm";

const LICENSE_KEY = "AZX-PRO-7F2A-K8XN-9QRT-MWZE-2025";

const INITIAL_ACTIVATIONS = [
  { device: "Домашний ПК (Windows 11)", ip: "185.220.101.42", date: "24 Июл 2025", status: "active" },
  { device: "MacBook Pro Dmitry", ip: "91.108.4.180", date: "21 Июл 2025", status: "idle" },
  { device: "Игровой ноутбук Asus", ip: "178.62.194.22", date: "18 Июл 2025", status: "warning" }
];

export default function PageKeys() {
  const [copied, setCopied] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<string | null>(null);
  const [activations, setActivations] = useState(INITIAL_ACTIVATIONS);

  const handleCopy = () => {
    navigator.clipboard.writeText(LICENSE_KEY).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRevoke = (device: string) => {
    setActivations((prev) => prev.filter((a) => a.device !== device));
    alert(`Активация для устройства "${device}" успешно аннулирована.`);
  };

  return (
    <div className="page-enter">
      {/* License Key */}
      <div className="card section-gap">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "18px" }}>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "3px" }}>Ваш лицензионный ключ</div>
            <div style={{ fontSize: "13px", color: "#8C8986" }}>Создан 18 Июл 2025 — Доступно устройств: 3</div>
          </div>
          <span className={`status-dot ${activations.some(a => a.status === "active") ? "active" : "idle"}`} style={{ marginTop: "6px" }} />
        </div>

        {/* Terminal block */}
        <div className="key-wrapper" style={{ position: "relative", marginBottom: "16px" }}>
          <div className="terminal-block" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "10px", color: "#5C8B68", opacity: 0.5, marginBottom: "3px" }}>
                $ az-extractor --license
              </div>
              <span style={{ userSelect: "all" }}>{LICENSE_KEY}</span>
            </div>
            <button
              className="copy-btn"
              onClick={handleCopy}
              style={{
                background: copied ? "rgba(92,139,104,0.15)" : "rgba(92,139,104,0.1)",
                border: "1px solid rgba(92,139,104,0.2)",
                borderRadius: "5px",
                padding: "6px 7px",
                cursor: "pointer",
                color: "#5C8B68",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
                transition: "all 300ms ease"
              }}
              title="Копировать ключ"
            >
              {copied ? <IcCheck size={14} /> : <IcCopy size={14} />}
            </button>
          </div>
        </div>

        {/* Amber warning alert */}
        <div style={{
          background: "rgba(200, 150, 62, 0.05)",
          borderLeft: "2px solid #C8963E",
          color: "#C8963E",
          padding: "8px 12px",
          borderRadius: "0 4px 4px 0",
          fontSize: "13px",
          display: "flex", alignItems: "flex-start", gap: "8px",
          lineHeight: 1.5
        }}>
          <span style={{ flexShrink: 0, marginTop: "1px" }}><IcWarning size={13} /></span>
          <span>Этот ключ поддерживает привязку только к 1 активному игровому процессу на ПК. Распространяйте с осторожностью.</span>
        </div>
      </div>

      {/* Key details */}
      <div className="card section-gap" style={{ padding: "20px" }}>
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#E4E2E0", marginBottom: "16px" }}>Характеристики лицензии</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
          {[
            { label: "Активаций занято", value: `${activations.length} / 3` },
            { label: "Истекает", value: "18 Июл 2026" },
            { label: "Алгоритм защиты", value: "HMAC-SHA256" }
          ].map(m => (
            <div key={m.label}>
              <div style={{ fontSize: "11px", color: "#6B6865", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600, marginBottom: "4px" }}>{m.label}</div>
              <div style={{ fontSize: "14px", fontWeight: 500, color: "#E4E2E0" }}>{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activations Table */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 20px 14px", borderBottom: "1px solid #1E1C1A" }}>
          <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0" }}>Список подключенных устройств</div>
          <div style={{ fontSize: "13px", color: "#8C8986", marginTop: "2px" }}>
            Зарегистрировано устройств: {activations.length}
          </div>
        </div>

        {/* Table header */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.2fr 100px", padding: "8px 20px 6px" }}>
          {["Устройство", "IP адрес", "Дата активации", ""].map((col, i) => (
            <div key={i} style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#6B6865" }}>
              {col}
            </div>
          ))}
        </div>

        {/* Table rows */}
        {activations.length === 0 ? (
          <div style={{ padding: "32px 20px", textAlign: "center", color: "#6B6865", fontSize: "14px" }}>
            Активных сессий не найдено
          </div>
        ) : (
          activations.map((row, i) => (
            <div
              key={i}
              className="table-row"
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1.5fr 1.2fr 100px",
                padding: "10px 20px",
                alignItems: "center"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className={`status-dot ${row.status}`} />
                <span style={{ fontSize: "13px", color: "#E4E2E0", fontWeight: 500 }}>{row.device}</span>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#8C8986" }}>{row.ip}</div>
              <div style={{ fontSize: "13px", color: "#8C8986" }}>{row.date}</div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  className="btn-danger"
                  style={{ fontSize: "12px", padding: "4px 8px", border: "1px solid rgba(200,99,91,0.2)", borderRadius: "6px" }}
                  onClick={() => setRevokeTarget(row.device)}
                >
                  Сбросить
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Revoke confirm modal */}
      {revokeTarget && (
        <ModalConfirm
          deviceName={revokeTarget}
          onClose={() => setRevokeTarget(null)}
          onConfirm={() => handleRevoke(revokeTarget)}
        />
      )}
    </div>
  );
}
