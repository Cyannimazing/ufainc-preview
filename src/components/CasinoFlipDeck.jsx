'use client';

import React, { useState } from 'react';
import { RotateCw, Layers } from 'lucide-react';
import { TextWithAnchor } from './Primitives';

/**
 * Bespoke luxury vector emblems strictly in Brushed Gold (#E5BA5A / #F6DC8C) & Rose-Coral (#FF4B6E).
 */
function GameEmblem({ name, isLive }) {
  const key = (name || '').toLowerCase();
  const accent = isLive ? '#FF4B6E' : '#F6DC8C';

  if (key.includes('baccarat')) {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
        <rect
          x="10"
          y="14"
          width="26"
          height="36"
          rx="4"
          transform="rotate(-10 10 14)"
          fill="#160F29"
          stroke="#E5BA5A"
          strokeWidth="1.75"
        />
        <rect
          x="26"
          y="12"
          width="26"
          height="36"
          rx="4"
          transform="rotate(8 26 12)"
          fill="#1F1538"
          stroke={accent}
          strokeWidth="1.75"
        />
        <path d="M38 25l4 5-4 5-4-5 4-5z" fill="#E5BA5A" />
        <circle cx="20" cy="24" r="2.2" fill={accent} />
      </svg>
    );
  }

  if (key.includes('blackjack')) {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
        <rect
          x="11"
          y="13"
          width="26"
          height="38"
          rx="4"
          transform="rotate(-8 11 13)"
          fill="#160F29"
          stroke="#E5BA5A"
          strokeWidth="1.75"
        />
        <rect
          x="27"
          y="12"
          width="26"
          height="38"
          rx="4"
          transform="rotate(7 27 12)"
          fill="#1F1538"
          stroke={accent}
          strokeWidth="1.75"
        />
        <text
          x="39"
          y="36"
          textAnchor="middle"
          fill="#F6DC8C"
          fontSize="14"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          21
        </text>
        <path
          d="M21 26c0-2.5 3-5 3-5s3 2.5 3 5a3 3 0 01-6 0z"
          fill={accent}
        />
      </svg>
    );
  }

  if (key.includes('roulette')) {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="#160F29" stroke="#E5BA5A" strokeWidth="1.8" />
        <circle cx="32" cy="32" r="15" stroke={accent} strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="32" cy="32" r="6" fill="#1F1538" stroke="#F6DC8C" strokeWidth="1.6" />
        <path
          d="M32 10v16M32 38v16M10 32h16M38 32h16M16.5 16.5l11.2 11.2M36.3 36.3l11.2 11.2M47.5 16.5L36.3 27.7M27.7 36.3L16.5 47.5"
          stroke="#E5BA5A"
          strokeWidth="1.2"
          opacity="0.65"
        />
        <circle cx="42" cy="21" r="2.6" fill="#F8F7FC" />
      </svg>
    );
  }

  if (key.includes('poker')) {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
        <rect
          x="16"
          y="10"
          width="32"
          height="44"
          rx="5"
          fill="#1F1538"
          stroke="#E5BA5A"
          strokeWidth="1.8"
        />
        <path
          d="M32 19c-5 6.5-10 10.2-10 15a5.8 5.8 0 0010 3.9 5.8 5.8 0 0010-3.9c0-4.8-5-8.5-10-15z"
          fill={accent}
        />
        <path d="M29 44h6l-1.5-6h-3L29 44z" fill="#E5BA5A" />
      </svg>
    );
  }

  // Sic Bo / Dice Games (3D Dice Cluster)
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" aria-hidden="true">
      <rect
        x="11"
        y="24"
        width="22"
        height="22"
        rx="4.5"
        fill="#160F29"
        stroke="#E5BA5A"
        strokeWidth="1.75"
      />
      <circle cx="17.5" cy="30.5" r="2" fill="#F6DC8C" />
      <circle cx="26.5" cy="39.5" r="2" fill="#F6DC8C" />
      <circle cx="22" cy="35" r="2" fill={accent} />

      <rect
        x="30"
        y="15"
        width="23"
        height="23"
        rx="4.5"
        fill="#1F1538"
        stroke={accent}
        strokeWidth="1.75"
      />
      <circle cx="36.5" cy="21.5" r="2" fill="#E5BA5A" />
      <circle cx="46.5" cy="21.5" r="2" fill="#E5BA5A" />
      <circle cx="36.5" cy="31.5" r="2" fill="#E5BA5A" />
      <circle cx="46.5" cy="31.5" r="2" fill="#E5BA5A" />
      <circle cx="41.5" cy="26.5" r="2" fill="#F8F7FC" />
    </svg>
  );
}

const CARD_META = {
  baccarat: { corner: '9', suit: 'B', subtitle: 'Player · Banker · Tie' },
  blackjack: { corner: '21', suit: 'A', subtitle: 'Hit · Stand · Double' },
  roulette: { corner: '0', suit: 'R', subtitle: 'Numbers · Colors · Ranges' },
  poker: { corner: 'A', suit: 'P', subtitle: 'Dealer & Table Hands' },
  'sic bo': { corner: '3D', suit: 'S', subtitle: 'Totals · Pairs · Triples' },
  'dice games': { corner: '2D', suit: 'D', subtitle: 'Virtual Dice Layouts' },
};

export default function CasinoFlipDeck({
  items,
  mode = 'live',
  anchor = null,
  anchorHref = '#casino',
  colsClass = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
}) {
  const isLive = mode === 'live';
  const [flippedMap, setFlippedMap] = useState({});

  const allFlipped = items.length > 0 && items.every((it) => flippedMap[it.head]);

  const toggleCard = (head) => {
    setFlippedMap((prev) => ({ ...prev, [head]: !prev[head] }));
  };

  const toggleAll = () => {
    const nextState = !allFlipped;
    items.forEach((it, idx) => {
      setTimeout(() => {
        setFlippedMap((prev) => ({ ...prev, [it.head]: nextState }));
      }, idx * 70);
    });
  };

  return (
    <div className="mt-6">
      {/* Subtle Deck Action Bar */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-dim">
          Click any game card to flip rules &amp; details
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold bg-amethyst border border-hairlineHi text-goldLight hover:border-gold/65 hover:bg-amethystHi active:scale-95 transition-all duration-200"
        >
          <Layers className="w-3.5 h-3.5 text-gold" />
          <span>{allFlipped ? 'Reset Deck' : 'Flip All Cards'}</span>
        </button>
      </div>

      {/* Interactive 3D Playing-Card Grid */}
      <div data-reveal-grid className={`grid ${colsClass} gap-5`}>
        {items.map((item) => {
          const isFlipped = !!flippedMap[item.head];
          const meta = CARD_META[item.head.toLowerCase()] || {
            corner: 'U',
            suit: 'G',
            subtitle: 'Casino Table',
          };

          return (
            <div
              key={item.head}
              onClick={() => toggleCard(item.head)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(item.head);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={`${item.head} — ${isFlipped ? 'show front of card' : 'flip card to read details'}`}
              className="card-flip-scene h-[288px] cursor-pointer group focus:outline-none"
            >
              <div className={`card-flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                {/* FRONT FACE: Luxury Casino Playing Card */}
                <div
                  className={`card-flip-face foil-shimmer rounded-2xl p-5 flex flex-col justify-between bg-gradient-to-br from-[#241842] via-[#170F2B] to-[#0B0716] border transition-all duration-300 shadow-xl shadow-black/45 group-hover:-translate-y-1.5 ${
                    isLive
                      ? 'border-coral/40 group-hover:border-gold/75 group-hover:shadow-[0_18px_38px_-14px_rgba(255,75,110,0.35)]'
                      : 'border-gold/35 group-hover:border-gold/75 group-hover:shadow-[0_18px_38px_-14px_rgba(229,186,90,0.3)]'
                  }`}
                >
                  {/* Subtle inner playing-card pinstripe frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-xl border border-gold/15"
                  />

                  {/* Top Row: Corner Rank + Mode Pill */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-obsidian/85 border border-gold/35 text-[12px] font-extrabold text-goldLight">
                      {meta.corner}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-bold tracking-wider whitespace-nowrap border ${
                        isLive
                          ? 'bg-coral/15 text-coral border-coral/40'
                          : 'bg-amethystHi text-goldLight border-hairlineHi'
                      }`}
                    >
                      {isLive ? '● LIVE HD' : 'FAST RNG'}
                    </span>
                  </div>

                  {/* Centerpiece Emblem + Title */}
                  <div className="relative z-10 flex flex-col items-center text-center my-auto">
                    <div
                      className={`w-[76px] h-[76px] rounded-2xl bg-obsidian/85 border flex items-center justify-center shadow-inner transition-transform duration-300 group-hover:scale-110 ${
                        isLive ? 'border-coral/35' : 'border-gold/35'
                      }`}
                    >
                      <GameEmblem name={item.head} isLive={isLive} />
                    </div>
                    <h4 className="mt-4 text-[19px] font-extrabold tracking-tight text-ink group-hover:text-goldLight transition-colors">
                      {item.head}
                    </h4>
                    <span className="mt-1 text-[11.5px] font-medium text-dim">
                      {meta.subtitle}
                    </span>
                  </div>

                  {/* Bottom Cue */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold text-gold/90 pt-2 border-t border-hairline/60">
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCw className="w-3 h-3 transition-transform duration-300 group-hover:rotate-90" />
                      <span>Tap to flip</span>
                    </span>
                    <span className="text-[10px] font-bold text-dim uppercase tracking-widest">
                      {meta.corner}
                    </span>
                  </div>
                </div>

                {/* BACK FACE: Verbatim Document Details */}
                <div
                  className={`card-flip-face card-flip-back rounded-2xl p-5 flex flex-col justify-between bg-gradient-to-br from-[#2B1D4E] via-[#1A1133] to-[#0D0819] border shadow-2xl shadow-black/60 ${
                    isLive ? 'border-gold/65' : 'border-gold/55'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-gold/25">
                      <h4 className="text-[16px] font-extrabold text-goldLight">
                        {item.head}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold border whitespace-nowrap ${
                          isLive
                            ? 'bg-coral/15 text-coral border-coral/40'
                            : 'bg-obsidian text-gold border-gold/40'
                        }`}
                      >
                        {isLive ? '● LIVE HD' : 'FAST RNG'}
                      </span>
                    </div>

                    <p
                      className="mt-3.5 text-[13.5px] leading-[1.65] text-muted prose-justified"
                      onClick={(e) => {
                        if (e.target.tagName === 'A') e.stopPropagation();
                      }}
                    >
                      <TextWithAnchor
                        text={item.desc}
                        anchor={anchor}
                        href={anchorHref}
                      />
                    </p>
                  </div>

                  <div className="pt-3 border-t border-hairline/70 flex items-center justify-between text-[11px] font-semibold text-gold">
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCw className="w-3 h-3 -scale-x-100" />
                      <span>Flip back</span>
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-dim">
                      UFA CASINO
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
