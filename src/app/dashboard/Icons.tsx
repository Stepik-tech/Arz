import React from "react";

// ─── SVG ИКОНКИ ДАШБОРДА ─────────────────────────────────────────────────────

export const IcCopy = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.5" />
    <path d="M10.5 5.5V3.5A1.5 1.5 0 009 2H3.5A1.5 1.5 0 002 3.5V9A1.5 1.5 0 003.5 10.5H5.5" />
  </svg>
);

export const IcCheck = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 8.5L6 12L13.5 4.5" />
  </svg>
);

export const IcClose = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M3 3L13 13M13 3L3 13" />
  </svg>
);

export const IcShield = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3L4 8v8c0 7 5 11.5 12 14 7-2.5 12-7 12-14V8L16 3z" />
    <path d="M11 16.5L14.5 20L21 13" />
  </svg>
);

export const IcKey = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="14" r="6" />
    <path d="M17 14H28M24 14V18" />
  </svg>
);

export const IcDevice = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="6" width="24" height="16" rx="2" />
    <path d="M11 28h10M16 22v6" />
  </svg>
);

export const IcGear = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="16" cy="16" r="4" />
    <path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.1 7.1l2.1 2.1M22.8 22.8l2.1 2.1M7.1 24.9l2.1-2.1M22.8 9.2l2.1-2.1" />
  </svg>
);

export const IcWarning = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2L14.5 13.5H1.5L8 2z" />
    <path d="M8 7v3.5" strokeWidth="1.8" />
    <circle cx="8" cy="12" r="0.5" fill="currentColor" strokeWidth="0" />
  </svg>
);

export const IcExternal = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 2.5H2.5A1.5 1.5 0 001 4v5.5A1.5 1.5 0 002.5 11H8A1.5 1.5 0 009.5 9.5V7" />
    <path d="M7 1.5H10.5V5M10.5 1.5L5.5 6.5" />
  </svg>
);

export const IcRefresh = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13.5 2.5V6.5H9.5" />
    <path d="M13.5 6.5A5.5 5.5 0 103.5 4.5" />
  </svg>
);
