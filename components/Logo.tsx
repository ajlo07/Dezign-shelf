import React from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 36, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Dezign Shelf Logo"
    >
      <rect width="40" height="40" rx="10" fill="url(#ds_logo_bg)" />
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="9.5"
        stroke="url(#ds_logo_border)"
        strokeOpacity="0.4"
      />
      {/* Abstract 'D' and 'S' / Shelf Motif */}
      <path
        d="M12 12H21C24.3137 12 27 14.6863 27 18C27 21.3137 24.3137 24 21 24H12V12Z"
        stroke="url(#ds_logo_accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 20.5C18 20.5 20 19.5 21.5 21C23 22.5 21.5 25 19.5 25.5C17.5 26 15 25 15 28C15 31 18.5 30.5 21 29.5"
        stroke="url(#ds_logo_accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Shelf Base Line */}
      <path
        d="M10 30.5H30"
        stroke="url(#ds_logo_accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Sparkle Accent */}
      <circle cx="28" cy="12" r="1.5" fill="#90D5EB" />

      <defs>
        <linearGradient
          id="ds_logo_bg"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1C2632" />
          <stop offset="1" stopColor="#10151C" />
        </linearGradient>
        <linearGradient
          id="ds_logo_border"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#72B8CE" />
          <stop offset="1" stopColor="#354454" />
        </linearGradient>
        <linearGradient
          id="ds_logo_accent"
          x1="10"
          y1="10"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#90D5EB" />
          <stop offset="1" stopColor="#72B8CE" />
        </linearGradient>
      </defs>
    </svg>
  );
}
