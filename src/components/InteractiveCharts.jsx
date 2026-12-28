'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * Interactive SVG Donut Chart:
 * Hover or click any arc or legend row to highlight that slice and live-morph the center readout!
 */
export function InteractiveDonut({
  segments,
  totalValue,
  totalLabel,
  size = 136,
  strokeW = 15,
  centerTone = 'text-ink',
  activeIndex,
  onHoverIndex,
}) {
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + s.val, 0);
  let acc = 0;

  const activeSeg = activeIndex !== null && activeIndex >= 0 ? segments[activeIndex] : null;
  const displayVal = activeSeg ? String(activeSeg.centerVal ?? activeSeg.val) : String(totalValue);
  const displayLbl = activeSeg ? (activeSeg.shortLabel || activeSeg.label) : totalLabel;

  return (
    <div
      className="relative shrink-0 flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      onMouseLeave={() => onHoverIndex && onHoverIndex(null)}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 overflow-visible">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#2E214D"
          strokeWidth={strokeW}
          opacity="0.4"
        />
        {segments.map((seg, idx) => {
          const len = (seg.val / total) * circ - 3.5;
          const offset = -acc;
          acc += (seg.val / total) * circ;
          const isActive = activeIndex === idx;
          const isDimmed = activeIndex !== null && activeIndex !== idx;
          return (
            <circle
              key={seg.label + idx}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={isActive ? strokeW + 3 : strokeW}
              strokeDasharray={`${Math.max(4, len)} ${circ}`}
              strokeDashoffset={offset}
              onMouseEnter={() => onHoverIndex && onHoverIndex(idx)}
              onClick={() => onHoverIndex && onHoverIndex(isActive ? null : idx)}
              className="cursor-pointer transition-all duration-300 ease-out"
              style={{
                opacity: isDimmed ? 0.32 : 1,
                filter: isActive ? `drop-shadow(0 0 8px ${seg.color}88)` : 'none',
              }}
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-3">
        <span
          className={`font-extrabold leading-none transition-all duration-200 ${
            size >= 130 ? 'text-[26px]' : 'text-[20px]'
          } ${activeSeg ? 'text-goldLight scale-105' : centerTone}`}
        >
          {displayVal}
        </span>
        <span className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.12em] text-gold truncate max-w-[82%]">
          {displayLbl}
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Copy-to-Clipboard button with smooth IN & OUT Copied pill badge.
 */
export function CopyPillButton({ value, label = 'Copy', className = '' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-[0.1em] border transition-all duration-200 ${
        copied
          ? 'bg-gold-metallic text-obsidian border-gold scale-105'
          : 'bg-obsidian/80 text-goldLight border-gold/40 hover:border-gold hover:bg-amethystHi'
      } ${className}`}
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}

/**
 * Cursor-tracking subtle brushed-gold specular spotlight wrapper for showcase cards.
 */
export function SpotlightCard({ children, className = '', gold = false }) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y, active: true });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${gold ? 'surface-card-gold' : 'surface-card'} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}% ${pos.y}%, rgba(229,186,90,0.14), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Tactile 3D Perspective Cursor-Tilt Wrapper for signature hardware & metallic cards.
 */
export function Tilt3D({ children, className = '', maxDeg = 6 }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * maxDeg * 2,
      ry: px * maxDeg * 2,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
      className={className}
      style={{ perspective: '1000px' }}
    >
      <div
        className="w-full h-full transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
