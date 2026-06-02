"use client";

import React, { useState } from "react";
import { IcShield, IcExternal } from "./Icons";
import ModalChangePlan from "./ModalChangePlan";

export default function PageSubscription() {
  const [showModal, setShowModal] = useState(false);
  const daysLeft = 340;
  const totalDays = 365;
  const pct = Math.round((daysLeft / totalDays) * 100);

  const features = [
    { label: "Полное поточное извлечение памяти GTA SA", on: true },
    { label: "Мульти-аккаунт доступ и дамп MoonLoader", on: true },
    { label: "Автоматическое обновление при патчах серверов", on: true },
    { label: "Приоритетная круглосуточная поддержка", on: true },
    { label: "Ранний доступ к закрытым бета-версиям софта", on: false }
  ];

  return (
    <div className="page-enter">
      {/* Plan Status */}
      <div className="card section-gap">
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span className="status-dot active" />
              <span style={{ fontSize: "13px", color: "#5C8B68", fontWeight: 500 }}>Активна</span>
            </div>
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "3px" }}>Pro Plan</div>
            <div style={{ fontSize: "13px", color: "#8C8986" }}>Оплачена до 28 июня 2026 года</div>
          </div>
          <button className="btn-secondary" style={{ border: "1px solid rgba(255,255,255,0.06)" }} onClick={() => setShowModal(true)}>
            Управлять планом
          </button>
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: "6px", display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "12px", color: "#6B6865" }}>Период подписки</span>
          <span style={{ fontSize: "12px", color: "#8C8986", fontWeight: 500 }}>Осталось дней: {daysLeft}</span>
        </div>
        <div style={{ height: "3px", background: "#1E1C1A", borderRadius: "99px", overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: "#5C8B68",
            borderRadius: "99px",
            transition: "width 600ms ease"
          }} />
        </div>
      </div>

      {/* Included features */}
      <div className="card section-gap">
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "18px" }}>Включенные возможности</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {features.map((f) => (
            <div key={f.label} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <input
                type="checkbox"
                className="custom-checkbox"
                checked={f.on}
                readOnly
              />
              <span style={{ fontSize: "14px", color: f.on ? "#E4E2E0" : "#6B6865" }}>{f.label}</span>
              {!f.on && (
                <span style={{
                  fontSize: "11px", fontWeight: 600, color: "#C88D5B",
                  background: "rgba(200,141,91,0.08)",
                  padding: "2px 7px", borderRadius: "99px",
                  letterSpacing: "0.05em"
                }}>Premium</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Billing info */}
      <div className="card section-gap">
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0", marginBottom: "18px" }}>Платежная информация Stripe</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
          {[
            { label: "Активный план подписки", value: "Pro Plan (Годовой)" },
            { label: "Стоимость биллинга", value: "999₽ / месяц" },
            { label: "Следующее списание", value: "28 Июня 2026" },
            { label: "Способ оплаты", value: "Visa •••• 4821" }
          ].map(m => (
            <div key={m.label}>
              <div style={{ fontSize: "11px", color: "#6B6865", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600, marginBottom: "4px" }}>{m.label}</div>
              <div style={{ fontSize: "14px", fontWeight: 500, color: "#E4E2E0" }}>{m.value}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button className="btn-primary" onClick={() => setShowModal(true)}>Апгрейд до Ultimate Plan</button>
          <button className="btn-danger" style={{ fontSize: "13px" }} onClick={() => alert("Подписка будет активна до конца оплаченного периода.")}>Отменить подписку</button>
        </div>
      </div>

      {/* Invoice history */}
      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: "18px 20px 14px", borderBottom: "1px solid #1E1C1A", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "16px", fontWeight: 600, color: "#E4E2E0" }}>История транзакций</span>
        </div>
        {[
          { date: "28 Июн 2025", amount: "999₽", status: "Оплачено" },
          { date: "28 Май 2025", amount: "999₽", status: "Оплачено" },
          { date: "28 Апр 2025", amount: "999₽", status: "Оплачено" },
          { date: "28 Мар 2025", amount: "999₽", status: "Оплачено" }
        ].map((inv, i) => (
          <div
            key={i}
            className="table-row"
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "13px", color: "#E4E2E0" }}>{inv.date}</span>
              <span style={{ fontSize: "13px", color: "#8C8986" }}>{inv.amount}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "12px", color: "#5C8B68", fontWeight: 500 }}>{inv.status}</span>
              <button className="btn-secondary" style={{ fontSize: "12px", padding: "3px 10px", display: "flex", alignItems: "center", gap: "5px" }} onClick={() => alert("Квитанция скачивается в формате PDF...")}>
                <IcExternal size={11} />
                PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && <ModalChangePlan onClose={() => setShowModal(false)} />}
    </div>
  );
}
