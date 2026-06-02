"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-[#0C0E12] text-[#EDEDEF] selection:bg-[#7C5CFC]/30 overflow-hidden pt-24 pb-12">
      
      {/* Background grid */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,92,252,0.03),transparent_50%)] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full h-[56px] z-50 flex justify-between items-center px-10 border-b border-[#1E2028] bg-[#0C0E12]/80 backdrop-blur-md">
        <Link href="/" className="font-extrabold text-[14px] uppercase tracking-widest bg-gradient-to-r from-white to-[#8B8D94] bg-clip-text text-transparent">
          Arizona Extractor
        </Link>
        <Link href="/auth/signin" className="text-[13px] font-medium text-[#8B8D94] hover:text-[#EDEDEF] transition-colors">
          Войти
        </Link>
      </header>

      <section className="max-w-[1200px] mx-auto px-10 text-center relative z-10">
        <h2 className="text-4xl font-extrabold mb-4">Гибкие тарифные планы</h2>
        <p className="text-[#8B8D94] text-sm max-w-[500px] mx-auto leading-relaxed">Выберите уровень возможностей реверс-инжиниринга, соответствующий вашим задачам.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          
          {/* Starter */}
          <div className="pricing-card bg-[#13161D] border border-[#1E2028] rounded-xl p-8 text-left flex flex-col justify-between">
            <div className="pricing-header">
              <div className="w-[100px] h-[100px] mx-auto mb-6 relative opacity-60">
                <img src="/images/pose1.png" className="absolute inset-0 w-full h-full object-cover rounded-full" alt="Starter" />
              </div>
              <h3 className="text-lg font-semibold text-[#8B8D94]">Starter</h3>
              <div className="price text-3xl font-extrabold mt-2">499₽<span className="text-[#8B8D94] text-xs">/мес</span></div>
              <p className="text-xs text-[#8B8D94] mt-4 mb-6">Базовый набор инструментов для начинающих разработчиков.</p>
              <div className="flex flex-col gap-3 text-xs text-[#8B8D94]">
                <div className="flex items-center gap-2">
                  <svg fill="none" viewBox="0 0 24 24" className="stroke-[#10b981] stroke-2 w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  <span>Базовый дамп адресного пространства памяти</span>
                </div>
              </div>
            </div>
            <Link href="/auth/signup" className="btn-secondary w-full text-center py-3 mt-8 block">Купить Starter</Link>
          </div>

          {/* Pro */}
          <div className="pricing-card pro-tier bg-[#181C25] border border-[#7C5CFC]/30 rounded-xl p-8 text-left flex flex-col justify-between relative">
            <span className="absolute -top-2.5 right-4 bg-rgba(124,92,252,0.15) border border-[#7C5CFC]/30 px-2 py-0.5 rounded-full text-[9px] font-bold text-[#7C5CFC] uppercase">Popular</span>
            <div className="pricing-header">
              <div className="w-[100px] h-[100px] mx-auto mb-6 relative">
                <img src="/images/pose2.png" className="absolute inset-0 w-full h-full object-cover rounded-full" alt="Pro" />
              </div>
              <h3 className="text-lg font-semibold text-[#8B8D94]">Pro Plan</h3>
              <div className="price text-3xl font-extrabold mt-2">999₽<span className="text-[#8B8D94] text-xs">/мес</span></div>
              <p className="text-xs text-[#8B8D94] mt-4 mb-6">Полный набор профессиональных инструментов реверс-инжиниринга.</p>
              <div className="flex flex-col gap-3 text-xs text-[#8B8D94]">
                <div className="flex items-center gap-2">
                  <svg fill="none" viewBox="0 0 24 24" className="stroke-[#10b981] stroke-2 w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  <span>Глубокий поиск и MiniDump-анализ структур</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg fill="none" viewBox="0 0 24 24" className="stroke-[#10b981] stroke-2 w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  <span>Полное извлечение CEF HTML/CSS веб-интерфейсов</span>
                </div>
              </div>
            </div>
            <Link href="/auth/signup" className="btn-primary w-full text-center py-3 mt-8 block">Купить Pro</Link>
          </div>

          {/* Ultimate */}
          <div className="pricing-card bg-[#13161D] border border-[#1E2028] rounded-xl p-8 text-left flex flex-col justify-between">
            <div className="pricing-header">
              <div className="w-[100px] h-[100px] mx-auto mb-6 relative">
                <img src="/images/pose3.png" className="absolute inset-0 w-full h-full object-cover rounded-full" alt="Ultimate" />
              </div>
              <h3 className="text-lg font-semibold text-[#8B8D94]">Ultimate</h3>
              <div className="price text-3xl font-extrabold mt-2">1999₽<span className="text-[#8B8D94] text-xs">/мес</span></div>
              <p className="text-xs text-[#8B8D94] mt-4 mb-6">Абсолютный пик возможностей для команд и профессионалов.</p>
              <div className="flex flex-col gap-3 text-xs text-[#8B8D94]">
                <div className="flex items-center gap-2">
                  <svg fill="none" viewBox="0 0 24 24" className="stroke-[#10b981] stroke-2 w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  <span>Все функции тарифа Pro + 3D модели транспорта (.dff)</span>
                </div>
              </div>
            </div>
            <Link href="/auth/signup" className="btn-secondary w-full text-center py-3 mt-8 block">Купить Ultimate</Link>
          </div>

        </div>
      </section>

    </div>
  );
}
