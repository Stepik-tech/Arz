"use client";

import React, { useState, useEffect, useRef } from "react";
import { IcClose } from "./Icons";

const PLANS = [
  { id: "basic", label: "Starter Plan", price: "499₽", period: "/мес", features: ["1 устройство", "Базовый дамп памяти", "Email поддержка"] },
  { id: "pro", label: "Pro Plan", price: "999₽", period: "/мес", features: ["3 устройства", "Полная декомпиляция LUA", "Приоритетная поддержка", "Авто-обновления"] },
  { id: "premium", label: "Ultimate Plan", price: "1999₽", period: "/мес", features: ["10 устройств", "Выгрузка 3D моделей (.dff)", "24/7 поддержка", "Авто-обновления", "Бета-доступ"] }
];

export default function ModalChangePlan({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState("pro");
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleOverlay = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlay}
      className="overlay-enter"
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.65)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "24px"
      }}
    >
      <div
        className="modal-enter"
        style={{
          background: "rgba(19, 19, 21, 0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
          maxWidth: "420px",
          width: "100%",
          padding: "28px"
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "2px" }}>Сменить тариф</div>
            <div style={{ fontSize: "13px", color: "#8C8986" }}>Выберите подходящий план подписки</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B6865", padding: "4px", borderRadius: "4px", display: "flex" }}>
            <IcClose size={16} />
          </button>
        </div>

        {/* Plans */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
          {PLANS.map((plan) => {
            const isActive = selected === plan.id;
            return (
              <button
                key={plan.id}
                onClick={() => setSelected(plan.id)}
                style={{
                  background: isActive ? "rgba(200,141,91,0.07)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isActive ? "rgba(200,141,91,0.35)" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: "8px",
                  padding: "14px 16px",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 150ms ease",
                  width: "100%",
                  fontFamily: "inherit"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    {/* Radio */}
                    <div style={{
                      width: "14px", height: "14px",
                      borderRadius: "50%",
                      border: `1.5px solid ${isActive ? "#C88D5B" : "#3D3A37"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                      transition: "all 150ms ease"
                    }}>
                      {isActive && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#C88D5B" }} />}
                    </div>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: "#E4E2E0" }}>{plan.label}</span>
                  </div>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: isActive ? "#C88D5B" : "#8C8986" }}>
                    {plan.price}<span style={{ fontSize: "12px", fontWeight: 400, color: "#6B6865" }}>{plan.period}</span>
                  </span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", paddingLeft: "22px" }}>
                  {plan.features.map(f => (
                    <span key={f} style={{ fontSize: "12px", color: "#8C8986" }}>{f}</span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
          <button className="btn-secondary" onClick={onClose}>Отмена</button>
          <button className="btn-primary" onClick={onClose}>Подтвердить</button>
        </div>

      </div>
    </div>
  );
}
