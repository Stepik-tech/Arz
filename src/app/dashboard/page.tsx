"use client";

import React, { useState } from "react";

export default function DashboardHomePage() {
  const [licenseKey] = useState("AZX-PRO-7F2A-K8XN-9QRT-MWZE-2025");

  const stats = [
    { label: "Устройств активно", value: "1 / 3", note: "2 слота свободно" },
    { label: "Дампов сегодня", value: "1 248", note: "+18% относительно вчера" },
    { label: "Лицензия валидна", value: "340 дней", note: "До июня 2026 года" },
    { label: "Активность", value: "2 мин назад", note: "Домашний ПК (Win 11)" }
  ];

  return (
    <div className="flex flex-col gap-8 page-enter">
      
      {/* Hero Header */}
      <div className="mb-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="status-dot active" />
          <span className="text-[13px] text-[#5C8B68] font-medium">Pro Plan — Активен</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#E4E2E0] m-0">
          Добрый вечер, Дмитрий
        </h1>
        <p className="text-sm text-[#8C8986] mt-2">
          AZ Extractor запущен и готов к работе. Все системы функционируют в штатном режиме.
        </p>
      </div>

      {/* Premium Plan Banner Card */}
      <div className="bg-gradient-to-br from-[#181C25] to-[#131315] border border-white/[0.06] rounded-2xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-6">
          <div className="w-[100px] h-[100px] rounded-full bg-radial-gradient from-[#7C5CFC]/15 to-transparent relative overflow-hidden flex-shrink-0">
            <img src="/images/pose3.png" alt="Thumbs up mini" className="absolute inset-0 w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Pro Plan Active</h3>
            <p className="text-sm text-[#8C8986] mt-1">Лицензия оплачена до 28 июня 2026. Сессия привязки locked.</p>
          </div>
        </div>
        <a href="/dashboard/subscription" className="bg-[#C88D5B] hover:bg-[#D4986B] text-[#000000] px-6 py-3 text-sm font-semibold rounded-lg transition-colors flex-shrink-0 text-center">
          Управлять тарифом
        </a>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-6">
            <div className="text-[11px] font-semibold text-uppercase tracking-wider text-[#6B6865] mb-2">
              {s.label}
            </div>
            <div className="text-[24px] font-bold text-[#E4E2E0] tracking-tight mb-1">
              {s.value}
            </div>
            <div className="text-xs text-[#8C8986]">{s.note}</div>
          </div>
        ))}
      </div>

      {/* License key card */}
      <div className="card p-8 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div>
          <h4 className="text-xs font-semibold text-[#8C8986] uppercase tracking-wider">Ваш лицензионный ключ</h4>
          <div className="font-mono text-xl font-bold text-[#10b981] mt-2">{licenseKey}</div>
        </div>
        <button 
          onClick={() => {
            navigator.clipboard.writeText(licenseKey);
            alert("Лицензионный ключ скопирован!");
          }} 
          className="bg-transparent border border-white/[0.06] hover:bg-white/[0.02] text-[#E4E2E0] px-6 py-3 text-sm font-semibold rounded-lg transition-colors"
        >
          Скопировать ключ
        </button>
      </div>

      {/* Warnings card */}
      <div className="warning-card">
        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>Этот лицензионный ключ предназначен для активации только одного ПК единовременно. Запуск на новом устройстве автоматически деактивирует предыдущую сессию.</span>
      </div>

    </div>
  );
}
