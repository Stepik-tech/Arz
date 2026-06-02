"use client";

import React from "react";

type Page = "dashboard" | "keys" | "subscription" | "settings";

interface SidebarProps {
  page: Page;
  setPage: (p: Page) => void;
}

export default function Sidebar({ page, setPage }: SidebarProps) {
  const links: { id: Page; label: string; icon: string }[] = [
    { id: "dashboard", label: "Dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" },
    { id: "keys", label: "License Keys", icon: "M15 7a2 2 0 012 2m-2-2a2 2 0 00-2 2m2-2a2 2 0 002-2V5a2 2 0 00-2-2H9" },
    { id: "subscription", label: "Subscription", icon: "M3 10h18M7 15h1" },
    { id: "settings", label: "Settings", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066" }
  ];

  return (
    <aside className="bg-[#131315] border-r border-white/[0.06] p-8 flex flex-col justify-between">
      <div className="flex flex-col gap-2">
        {links.map((l) => (
          <div 
            key={l.id}
            onClick={() => setPage(l.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
              page === l.id ? "bg-white/[0.03] text-white" : "text-[#8C8986] hover:text-white hover:bg-white/[0.01]"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d={l.icon} />
            </svg>
            {l.label}
          </div>
        ))}
      </div>

      <div 
        onClick={() => window.location.href = "/"}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#8C8986] hover:text-[#C8635B] hover:bg-white/[0.01] cursor-pointer transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7" />
        </svg>
        Sign Out
      </div>
    </aside>
  );
}
