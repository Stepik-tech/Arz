"use client";

import React, { useEffect, useRef } from "react";

interface ModalConfirmProps {
  onClose: () => void;
  onConfirm: () => void;
  deviceName: string;
}

export default function ModalConfirm({ onClose, onConfirm, deviceName }: ModalConfirmProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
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
          maxWidth: "380px",
          width: "100%",
          padding: "28px"
        }}
      >
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "8px" }}>
          Сбросить активацию?
        </div>
        <div style={{ fontSize: "14px", color: "#8C8986", marginBottom: "24px", lineHeight: 1.6 }}>
          Это деактивирует устройство <span style={{ color: "#E4E2E0", fontWeight: 500 }}>{deviceName}</span> и освободит слот для лицензии.
        </div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
          <button className="btn-secondary" onClick={onClose}>Отмена</button>
          <button className="btn-danger" style={{ border: "1px solid rgba(200,99,91,0.25)", borderRadius: "6px" }} onClick={() => { onConfirm(); onClose(); }}>
            Деактивировать
          </button>
        </div>
      </div>
    </div>
  );
}
