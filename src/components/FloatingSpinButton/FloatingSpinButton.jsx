import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './FloatingSpinButton.css';

export default function FloatingSpinButton() {
  const location = useLocation();

  // Hide the floating shortcut when already on the dedicated Spin & Win page
  if (location.pathname === '/spin-win') {
    return null;
  }

  return (
    <Link
      to="/spin-win"
      aria-label="Spin and Win Exclusive Offers"
      className="bv-floating-spin-btn"
    >
      <span className="bv-floating-spin-wheel-wrap" aria-hidden="true">
        <svg viewBox="0 0 64 64" className="bv-floating-spin-wheel-svg">
          <circle cx="32" cy="32" r="30" fill="#292522" />
          <path d="M32 32 L32 2 A30 30 0 0 1 53.2 10.8 Z" fill="#B32632" />
          <path d="M32 32 L53.2 10.8 A30 30 0 0 1 62 32 Z" fill="#E7B83D" />
          <path d="M32 32 L62 32 A30 30 0 0 1 53.2 53.2 Z" fill="#57345C" />
          <path d="M32 32 L53.2 53.2 A30 30 0 0 1 32 62 Z" fill="#E68A23" />
          <path d="M32 32 L32 62 A30 30 0 0 1 10.8 53.2 Z" fill="#B32632" />
          <path d="M32 32 L10.8 53.2 A30 30 0 0 1 2 32 Z" fill="#FFF4DF" />
          <path d="M32 32 L2 32 A30 30 0 0 1 10.8 10.8 Z" fill="#57345C" />
          <path d="M32 32 L10.8 10.8 A30 30 0 0 1 32 2 Z" fill="#E7B83D" />
          <circle cx="32" cy="32" r="8" fill="#B32632" stroke="#E7B83D" strokeWidth="2.5" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E7B83D]">
          Try Your Luck
        </span>
        <span className="text-xs sm:text-sm font-bold text-[#FFF4DF] whitespace-nowrap">
          Spin &amp; Win
        </span>
      </span>
    </Link>
  );
}
