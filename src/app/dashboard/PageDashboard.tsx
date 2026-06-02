"use client";

import React from "react";
import { IcShield, IcKey, IcDevice, IcGear, IcRefresh } from "./Icons";

type Page = "dashboard" | "keys" | "subscription" | "settings";

interface PageDashboardProps {
  setPage: (p: Page) => void;
}

export default function PageDashboard({ setPage }: PageDashboardProps) {
  const stats = [
    { label: "Устройств активно", value: "1 / 3", note: "2 слота свободно" },
    { label: "Дампов сегодня", value: "1 248", note: "+18% относительно вчера" },
    { label: "Лицензия валидна", value: "340 дней", note: "До июня 2026 года" },
    { label: "Активность", value: "2 мин назад", note: "Домашний ПК (Win 11)" }
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="mb-10">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="status-dot active" />
          <span className="text-[13px] text-[#5C8B68] font-medium">Pro Plan — Активен</span>
        </div>
        <h1 className="text-[26px] font-bold text-[#E4E2E0] m-0 tracking-tight leading-normal">
          Добрый вечер, Дмитрий
        </h1>
        <p className="text-sm text-[#8C8986] m-0">
          Приложение AZ Extractor запущено. Все системы работают стабильно.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="card" style={{ padding: "18px 20px" }}>
            <div className="text-[11px] font-semibold text-uppercase tracking-wider text-[#6B6865] mb-2">
              {s.label}
            </div>
            <div className="text-[22px] font-bold text-[#E4E2E0] tracking-tight mb-1">
              {s.value}
            </div>
            <div className="text-xs text-[#8C8986]">{s.note}</div>
          </div>
        ))}
      </div>

      {/* Quick nav cards */}
      <div className="grid grid-cols-4 gap-3 mb-10">
        {[
          { icon: <IcShield size={20} />, label: "Статус плана", page: "subscription" as Page },
          { icon: <IcKey size={20} />, label: "Ваш ключ", page: "keys" as Page },
          { icon: <IcDevice size={20} />, label: "Устройства", page: "keys" as Page },
          { icon: <IcGear size={20} />, label: "Настройки", page: "settings" as Page }
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => setPage(item.page)}
            className="card"
            style={{
              padding: "18px 16px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "10px",
              textAlign: "left",
              fontFamily: "inherit",
              transition: "box-shadow 150ms ease"
            }}
          >
            <span style={{ color: "#6B6865" }}>{item.icon}</span>
            <span className="text-[13px] font-medium text-[#8C8986]">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Recent activity */}
      <div className="card section-gap" style={{ padding: "0" }}>
        <div className="p-5 flex items-center justify-between">
          <span className="text-sm font-semibold text-[#E4E2E0]">Последние извлечения</span>
          <button className="btn-secondary" style={{ fontSize: "13px", padding: "4px 10px", display: "flex", alignItems: "center", gap: "5px" }} onClick={() => alert("Таблица успешно обновлена!")}>
            <IcRefresh size={12} />
            Обновить
          </button>
        </div>
        <div>
          {[
            { action: "Извлечены данные персонажа", device: "Домашний ПК (Windows 11)", time: "2 мин назад", ok: true },
            { action: "Лицензионный ключ верифицирован", device: "Домашний ПК (Windows 11)", time: "5 мин назад", ok: true },
            { action: "Ошибка подключения инжектора", device: "Игровой ноутбук Asus", time: "3 часа назад", ok: false },
            { action: "Патч автообновления успешно применен", device: "Домашний ПК (Windows 11)", time: "6 часов назад", ok: true }
          ].map((row, i) => (
            <div key={i} className="table-row" style={{ padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className={`status-dot ${row.ok ? "active" : "warning"}`} />
                <div>
                  <div style={{ fontSize: "13px", color: "#E4E2E0", fontWeight: 500 }}>{row.action}</div>
                  <div style={{ fontSize: "12px", color: "#6B6865" }}>{row.device}</div>
                </div>
              </div>
              <span style={{ fontSize: "12px", color: "#6B6865", whiteSpace: "nowrap" }}>{row.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
