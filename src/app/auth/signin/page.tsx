"use client";

import React, { useState } from "react";
import Link from "next/link";


export default function SignInPage() {
  const [email, setEmail] = useState("developer@samp.pro");
  const [password, setPassword] = useState("password123");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Вход выполнен под пользователем: ${email}. NextAuth сессия установлена!`);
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
        <Link href="/auth/signup" className="text-[13px] font-medium text-[#8B8D94] hover:text-[#EDEDEF] transition-colors">
          Регистрация
        </Link>
      </header>

      {/* SPLIT LAYOUT */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.4fr_0.6fr] min-h-[calc(100vh-56px)]">
        
        {/* Left panel (Form) */}
        <div className="bg-[#13161D] border-r border-[#1E2028] px-10 flex flex-col justify-center py-12">
          <div className="max-w-[360px] w-full mx-auto flex flex-col gap-6">
            
            <div className="flex flex-col gap-1.5">
              <h2 className="text-3xl font-extrabold tracking-tight">Welcome back</h2>
              <p className="text-sm text-[#8B8D94]">Управляйте вашими лицензиями и подпиской.</p>
            </div>

            <form onSubmit={handleSignIn} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#8B8D94]">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  className="bg-[#0C0E12] border border-[#1E2028] text-[#EDEDEF] p-3 rounded-lg text-sm outline-none focus:border-[#7C5CFC] transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#8B8D94]">PASSWORD</label>
                <input 
                  type="password" 
                  className="bg-[#0C0E12] border border-[#1E2028] text-[#EDEDEF] p-3 rounded-lg text-sm outline-none focus:border-[#7C5CFC] transition-colors"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="flex justify-between items-center text-xs text-[#8B8D94]">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="accent-[#7C5CFC]" /> Запомнить меня
                </label>
                <a href="#" className="text-[#7C5CFC] hover:underline">Забыли пароль?</a>
              </div>

              <button type="submit" className="bg-[#7C5CFC] hover:bg-[#6849df] text-white p-3 text-sm font-semibold rounded-lg transition-colors mt-2">
                Sign In
              </button>
            </form>

            <div className="flex items-center text-center text-xs text-[#5D5F66] before:content-[''] before:flex-1 before:border-b before:border-[#1E2028] before:mr-2 after:content-[''] after:flex-1 after:border-b after:border-[#1E2028] after:ml-2">
              или
            </div>

            {/* Discord Login Button */}
            <button 
              className="bg-[#5865F2] hover:bg-[#4752c4] text-white p-3 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
              onClick={() => {
                alert("Перенаправление на Discord OAuth авторизацию...");
                window.location.href = "/dashboard";
              }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
              </svg>
              Войти через Discord
            </button>

            <p className="text-xs text-center text-[#8B8D94] mt-2">
              Нет аккаунта? <Link href="/auth/signup" className="text-[#7C5CFC] hover:underline">Создать аккаунт</Link>
            </p>

          </div>
        </div>

        {/* Right panel (Character actively typing) */}
        <div className="hidden lg:flex bg-gradient-to-br from-[#13161D] to-[#0C0E12] justify-center items-center relative p-8">
          <div className="relative w-[480px] aspect-square">
            <img 
              src="/images/pose1.png" 
              alt="Sign In Active Character" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Screen light glow */}
            <div className="absolute top-[41%] left-[49%] w-[80px] h-[40px] -rotate-[15deg] bg-[radial-gradient(ellipse,rgba(124,92,252,0.25)_0%,transparent_70%)] blur-[4px]" />
          </div>
        </div>

      </div>

    </div>
  );
}
