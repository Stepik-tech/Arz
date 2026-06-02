"use client";

import React, { useState } from "react";
import Link from "next/link";


export default function SignUpPage() {
  const [step, setStep] = useState<number>(1);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>("Pro");
  
  // Имитируем сгенерированный ключ на шаге 3
  const [licenseKey] = useState("AZRP-X98F-KA2D-09WS");

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep((prev) => prev + 1);
  };

  const finishSignUp = () => {
    alert("Регистрация завершена! Вход выполнен, подписка оформлена.");
    window.location.href = "/dashboard";
  };

  return (
    <div className="relative min-h-screen bg-[#0C0E12] text-[#EDEDEF] selection:bg-[#7C5CFC]/30 overflow-hidden pt-14">
      
      {/* Background grid overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(124,92,252,0.03),transparent_50%)] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.002)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.002)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />

      {/* FIXED NAVBAR */}
      <header className="fixed top-0 left-0 w-full h-[56px] z-50 flex justify-between items-center px-10 border-b border-[#1E2028] bg-[#0C0E12]/80 backdrop-blur-md">
        <Link href="/" className="font-extrabold text-[14px] uppercase tracking-widest bg-gradient-to-r from-white to-[#8B8D94] bg-clip-text text-transparent">
          Arizona Extractor
        </Link>
        <Link href="/auth/signin" className="text-[13px] font-medium text-[#8B8D94] hover:text-[#EDEDEF] transition-colors">
          Войти
        </Link>
      </header>

      {/* SPLIT LAYOUT */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.4fr_0.6fr] min-h-[calc(100vh-56px)]">
        
        {/* Left panel (Multi-step form wizard) */}
        <div className="bg-[#13161D] border-r border-[#1E2028] px-10 flex flex-col justify-center py-12">
          <div className="max-w-[360px] w-full mx-auto">
            
            {/* STEP 1: Account Creation */}
            {step === 1 && (
              <form onSubmit={handleNextStep} className="flex flex-col gap-6">
                <div className="flex gap-2 mb-2">
                  <div className="flex-1 h-1 bg-[#7C5CFC] rounded" />
                  <div className="flex-1 h-1 bg-[#1E2028] rounded" />
                  <div className="flex-1 h-1 bg-[#1E2028] rounded" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <h2 className="text-3xl font-extrabold tracking-tight">Регистрация</h2>
                  <p className="text-sm text-[#8B8D94]">Шаг 1 из 3: Создайте учетную запись разработчика.</p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#8B8D94]">USERNAME</label>
                    <input 
                      type="text" 
                      className="bg-[#0C0E12] border border-[#1E2028] text-[#EDEDEF] p-3 rounded-lg text-sm outline-none focus:border-[#7C5CFC] transition-colors"
                      placeholder="LoverOfLua"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#8B8D94]">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      className="bg-[#0C0E12] border border-[#1E2028] text-[#EDEDEF] p-3 rounded-lg text-sm outline-none focus:border-[#7C5CFC] transition-colors"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-[#8B8D94]">PASSWORD</label>
                    <input 
                      type="password" 
                      className="bg-[#0C0E12] border border-[#1E2028] text-[#EDEDEF] p-3 rounded-lg text-sm outline-none focus:border-[#7C5CFC] transition-colors"
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="bg-[#7C5CFC] hover:bg-[#6849df] text-white p-3 text-sm font-semibold rounded-lg transition-colors mt-2">
                    Продолжить
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: Plan Selection */}
            {step === 2 && (
              <div className="flex flex-col gap-6">
                <div className="flex gap-2 mb-2">
                  <div className="flex-1 h-1 bg-[#7C5CFC] rounded" />
                  <div className="flex-1 h-1 bg-[#7C5CFC] rounded" />
                  <div className="flex-1 h-1 bg-[#1E2028] rounded" />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <h2 className="text-3xl font-extrabold tracking-tight">Выберите тариф</h2>
                  <p className="text-sm text-[#8B8D94]">Шаг 2 из 3: Выберите подходящую лицензию.</p>
                </div>

                <div className="flex flex-col gap-3">
                  {/* Starter card */}
                  <div 
                    onClick={() => setSelectedPlan("Starter")}
                    className={`border p-4 rounded-xl flex justify-between items-center cursor-pointer transition-colors ${
                      selectedPlan === "Starter" ? "border-[#7C5CFC] bg-[#181C25]" : "border-[#1E2028] bg-[#0C0E12]"
                    }`}
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-white">Starter Plan</h4>
                      <p className="text-[11px] text-[#8B8D94]">Базовый дамп памяти</p>
                    </div>
                    <div className="text-sm font-bold">499₽/мес</div>
                  </div>

                  {/* Pro card */}
                  <div 
                    onClick={() => setSelectedPlan("Pro")}
                    className={`border p-4 rounded-xl flex justify-between items-center cursor-pointer transition-colors relative ${
                      selectedPlan === "Pro" ? "border-[#7C5CFC] bg-[#181C25]" : "border-[#1E2028] bg-[#0C0E12]"
                    }`}
                  >
                    <span className="absolute -top-2.5 right-4 bg-rgba(124,92,252,0.15) border border-[#7C5CFC]/30 px-2 py-0.5 rounded-full text-[9px] font-bold text-[#7C5CFC] uppercase">Popular</span>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Pro Plan</h4>
                      <p className="text-[11px] text-[#8B8D94]">CEF дампер + Lua декомпилятор</p>
                    </div>
                    <div className="text-sm font-bold">999₽/мес</div>
                  </div>

                  {/* Ultimate card */}
                  <div 
                    onClick={() => setSelectedPlan("Ultimate")}
                    className={`border p-4 rounded-xl flex justify-between items-center cursor-pointer transition-colors ${
                      selectedPlan === "Ultimate" ? "border-[#7C5CFC] bg-[#181C25]" : "border-[#1E2028] bg-[#0C0E12]"
                    }`}
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-white">Ultimate Plan</h4>
                      <p className="text-[11px] text-[#8B8D94]">3D модели + экспорт папок</p>
                    </div>
                    <div className="text-sm font-bold">1999₽/мес</div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-4">
                  <button onClick={() => setStep(3)} className="bg-[#7C5CFC] hover:bg-[#6849df] text-white p-3 text-sm font-semibold rounded-lg transition-colors">
                    Продолжить с {selectedPlan} Plan
                  </button>
                  <button onClick={() => setStep(3)} className="text-xs text-center text-[#8B8D94] hover:text-[#EDEDEF] transition-colors">
                    Пропустить, выберу позже
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Complete / License Key */}
            {step === 3 && (
              <div className="flex flex-col gap-6">
                <div className="flex gap-2 mb-2">
                  <div className="flex-1 h-1 bg-[#7C5CFC] rounded" />
                  <div className="flex-1 h-1 bg-[#7C5CFC] rounded" />
                  <div className="flex-1 h-1 bg-[#7C5CFC] rounded" />
                </div>
                
                <div className="flex flex-col gap-1.5 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 flex items-center justify-center mx-auto mb-2">
                    <svg className="w-6 h-6 stroke-[#10b981] stroke-2" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-extrabold tracking-tight">Аккаунт создан!</h2>
                  <p className="text-sm text-[#8B8D94]">Ваш персональный лицензионный ключ сгенерирован.</p>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[#8B8D94]">ЛИЦЕНЗИОННЫЙ КЛЮЧ АКТИВАЦИИ</label>
                  <div className="bg-[#0C0E12] border border-[#1E2028] p-4 rounded-lg font-mono text-[14px] font-bold text-[#10b981] flex justify-between items-center">
                    <span>{licenseKey}</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(licenseKey);
                        alert("Лицензионный ключ успешно скопирован в буфер обмена!");
                      }} 
                      className="text-[#8B8D94] hover:text-[#EDEDEF] p-1 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-[11px] text-[#8B8D94]">Используйте этот ключ для авторизации при первом запуске десктопного софта.</p>
                </div>

                <div className="flex flex-col gap-3 mt-4">
                  <button onClick={finishSignUp} className="bg-[#10b981] hover:bg-[#059669] text-white p-3 text-sm font-semibold rounded-lg transition-colors">
                    Скачать Arizona Extractor
                  </button>
                  <button onClick={finishSignUp} className="bg-transparent border border-[#1E2028] hover:bg-[#1C1E26] text-[#EDEDEF] p-3 text-sm font-semibold rounded-lg transition-colors">
                    Перейти в личный кабинет
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right panel (Changes dynamically according to step) */}
        <div className="hidden lg:flex bg-gradient-to-br from-[#13161D] to-[#0C0E12] justify-center items-center relative p-8">
          <div className="relative w-[480px] aspect-square">
            
            {/* Dynamic images based on signup progress */}
            {step === 1 && (
              <>
                <img src="/images/pose1.png" alt="Setup Account" className="absolute inset-0 w-full h-full object-cover transition-all" />
                {/* Secure overlay */}
                <div className="absolute top-[15%] left-[-40px] w-[220px] bg-[#7C5CFC]/15 border border-[#7C5CFC]/40 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-xl animate-bounce">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#7C5CFC]" />
                    <span className="text-[11px] font-mono font-bold text-white">STATUS: SECURED</span>
                  </div>
                  <p className="text-[11px] text-[#8B8D94] leading-normal">Регистрация защищена NextAuth.js. Данные шифруются ключами AES-256.</p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <img src="/images/pose1.png" alt="Choose Plan" className="absolute inset-0 w-full h-full object-cover transition-all" />
                {/* Holographic plan overlay */}
                <div className="absolute top-[15%] left-[-40px] w-[220px] bg-[#7C5CFC]/15 border border-[#7C5CFC]/40 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-xl animate-bounce">
                  <span className="text-[11px] font-bold text-[#8B8D94] uppercase">Выбранный тариф</span>
                  <div className="font-mono text-lg font-bold text-[#7C5CFC]">{selectedPlan.toUpperCase()} PLAN</div>
                  <p className="text-[11px] text-[#8B8D94]">Лицензия будет мгновенно сгенерирована и привязана к аккаунту.</p>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <img src="/images/pose3.png" alt="Success Completed" className="absolute inset-0 w-full h-full object-cover transition-all" />
                {/* Key hologram overlay */}
                <div className="absolute top-[15%] left-[-40px] w-[220px] bg-[#10b981]/15 border border-[#10b981]/40 backdrop-blur-md rounded-xl p-4 flex flex-col gap-2 shadow-xl animate-bounce">
                  <span className="text-[11px] font-bold text-[#10b981] uppercase">КЛЮЧ СОЗДАН</span>
                  <span className="font-mono text-xs text-white tracking-wide">{licenseKey}</span>
                  <p className="text-[11px] text-[#8B8D94]">Софт готов к первому локальному запуску и активации.</p>
                </div>
              </>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
