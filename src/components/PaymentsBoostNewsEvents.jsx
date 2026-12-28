'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Wallet,
  Building2,
  ShieldCheck,
  Zap,
  Newspaper,
  Calendar,
  Gift,
  Minus,
  Plus,
} from 'lucide-react';
import {
  ReadMoreClamp,
  SectionDivider,
  SectionKicker,
  DataTable,
  PaginatedTable,
} from './Primitives';
import { InteractiveDonut, SpotlightCard } from './InteractiveCharts';

const TRENDING_SCORES = [
  { tag: 'BOXING DAY HEADLINE', score: 'MCI 2 - 1 NEW' },
  { tag: 'AWAY WIN · 26 DEC', score: 'BHA 4 - 0 FUL' },
  { tag: 'AWAY WIN · 27 DEC', score: 'CHE 3 - 1 COV' },
  { tag: 'DRAW · 27 DEC', score: 'CRY 1 - 1 ARS' },
  { tag: 'HOME WIN · 27 DEC', score: 'MUN 2 - 0 NFO' },
];

const BONUS_BADGES = [
  { kicker: 'FREE SPINS · 10x', stat: '20', tone: 'text-gold' },
  { kicker: 'MEGA MOOLAH · 0x', stat: 'JACKPOT', tone: 'text-coral' },
  { kicker: 'WEEKLY · 1x', stat: '5%', tone: 'text-goldLight' },
  { kicker: 'VIP INVITE · 5x', stat: '10%', tone: 'text-gold' },
  { kicker: '1-12 PICKS', stat: '10฿', tone: 'text-gold' },
];

const STAKE_PRESETS = [10, 100, 1000, 20000];

const OUTCOME_SEGS = [
  { label: '6 Away Wins (Leading)', shortLabel: 'AWAY WINS', val: 6, color: '#FF4B6E', pct: '66.67%' },
  { label: '2 Draws', shortLabel: 'DRAWS', val: 2, color: '#634A99', pct: '22.22%' },
  { label: '1 Home Win', shortLabel: 'HOME WIN', val: 1, color: '#E5BA5A', pct: '11.11%' },
];

const BOOST_PICKS = [
  { id: 0, p: 'PICK 1', boost: 2.1, std: 2.0 },
  { id: 1, p: 'PICK 2', boost: 1.8, std: 1.7 },
  { id: 2, p: 'PICK 3', boost: 2.0, std: 1.9 },
];

export default function PaymentsBoostNewsEvents({ data }) {
  const { s5, s6, s7, s8 } = data;
  // Interactive Bet Boost stake + clickable 1-3 pick toggle (100% doc worked example numbers!)
  const [stake, setStake] = useState(10);
  const [activePicks, setActivePicks] = useState([true, true, true]);
  const [activeOutcome, setActiveOutcome] = useState(null);

  const clampedStake = Number.isFinite(stake) ? Math.min(20000, Math.max(10, stake)) : 10;
  const selectedPicks = BOOST_PICKS.filter((_, idx) => activePicks[idx]);
  const stdCombined = selectedPicks.reduce((a, p) => a * p.std, 1);
  const boostCombined = selectedPicks.reduce((a, p) => a * p.boost, 1);
  const stdReturn = (clampedStake * stdCombined).toFixed(2);
  const boostReturn = (clampedStake * boostCombined).toFixed(2);
  const boostDelta = (clampedStake * (boostCombined - stdCombined)).toFixed(2);
  const stdBarPct = Math.round((stdCombined / boostCombined) * 100);

  const togglePick = (idx) => {
    setActivePicks((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      if (!next.some(Boolean)) return prev; // Keep at least 1 pick active (doc: 1 to 12 selections)
      return next;
    });
  };

  const stepStake = (delta) => {
    setStake((prev) => {
      const next = (Number.isFinite(prev) ? prev : 10) + delta;
      return Math.min(20000, Math.max(10, next));
    });
  };

  const allFinishedRows = [...s7.finishedRowsP1, ...s7.finishedRowsP2];
  const leadStory = s7.stories[0];
  const secondaryStories = s7.stories.slice(1);

  return (
    <>
      {/* SECTION 05: DEPOSITS, WITHDRAWALS & PAYMENT CONDITIONS */}
      <section id="deposits" className="bg-aubergine border-b border-hairline py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <SectionKicker
            icon={Wallet}
            label="FINTECH PAYMENT PIPELINE · BANK & TRUE MONEY WALLET"
            tone="gold"
          />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            Which <span className="text-gold-metallic">Deposit Methods</span> are Available on Ufa?
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-muted prose-justified">
            {s5.intro}
          </p>

          {/* EXACT 1-TO-1 APPROVED FIGMA FINTECH MONEY-FLOW PIPELINE */}
          <div
            data-slide-x
            className="mt-8 rounded-2xl border border-hairlineHi bg-amethyst/45 p-6 sm:p-7"
          >
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-5 items-center">
              {/* 01 Linked Member Rails */}
              <div className="lg:col-span-3 rounded-2xl bg-obsidian/90 border border-gold/30 p-5">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                  01 · LINKED MEMBER RAILS
                </div>
                <div className="mt-3.5 space-y-2.5">
                  <div className="rounded-xl bg-amethyst/80 border border-hairlineHi px-3.5 py-2.5 flex items-center gap-2.5 text-[13.5px] font-semibold text-ink hover:border-gold/55 transition-colors">
                    <Building2 className="w-4 h-4 text-gold shrink-0" />
                    <span>Bank Account Transfer</span>
                  </div>
                  <div className="rounded-xl bg-amethyst/80 border border-hairlineHi px-3.5 py-2.5 flex items-center gap-2.5 text-[13.5px] font-semibold text-ink hover:border-gold/55 transition-colors">
                    <Wallet className="w-4 h-4 text-gold shrink-0" />
                    <span>True Money Wallet</span>
                  </div>
                </div>
              </div>

              {/* Arrow 1: 0 BAHT FEE -> 1-5 MIN */}
              <div className="lg:col-span-1 flex flex-col items-center justify-center gap-2 text-center">
                <span className="px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider bg-obsidian border border-gold/45 text-gold whitespace-nowrap">
                  0 BAHT FEE
                </span>
                <div className="flex items-center w-full justify-center text-gold">
                  <span className="hidden lg:block flex-1 border-t border-dashed border-gold/70" />
                  <ArrowRight className="w-4 h-4 rotate-90 lg:rotate-0 shrink-0" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-dim">
                  1-5 MIN
                </span>
              </div>

              {/* 02 UFA Shared Hub */}
              <div className="lg:col-span-3 foil-shimmer rounded-2xl bg-gradient-to-br from-[#2C1E52] via-[#1F1538] to-[#130C24] border border-gold/50 p-6 text-center shadow-xl shadow-black/40">
                <img
                  src="/images/ufa-logo.png"
                  alt="Ufa verified hub"
                  className="h-7 w-auto mx-auto object-contain"
                />
                <div className="mt-2.5 text-[24px] font-extrabold text-goldLight leading-tight">
                  100 baht min
                </div>
                <div className="mt-1.5 text-[12px] text-muted">
                  Shared Sportsbook, Live Football &amp; Casino Balance
                </div>
              </div>

              {/* Arrow 2: NAME MATCH -> OTP CHECK */}
              <div className="lg:col-span-1 flex flex-col items-center justify-center gap-2 text-center">
                <span className="px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider bg-obsidian border border-coral/45 text-coral whitespace-nowrap">
                  NAME MATCH
                </span>
                <div className="flex items-center w-full justify-center text-coral">
                  <span className="hidden lg:block flex-1 border-t border-dashed border-coral/70" />
                  <ArrowRight className="w-4 h-4 rotate-90 lg:rotate-0 shrink-0" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-dim">
                  OTP CHECK
                </span>
              </div>

              {/* 03 Verified Payout */}
              <div className="lg:col-span-3 rounded-2xl bg-obsidian/90 border border-gold/30 p-5">
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                  03 · VERIFIED PAYOUT
                </div>
                <div className="mt-2.5 text-[24px] font-extrabold text-ink leading-tight">
                  100 - 200,000฿
                </div>
                <div className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Returned directly to linked bank account or True Money Wallet in 1-5 minutes.
                </div>
              </div>
            </div>
          </div>

          <DataTable
            headers={s5.depHeaders}
            rows={s5.depRows}
            caption={s5.h2}
            className="mt-7"
          />

          <SectionDivider className="my-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <h3 className="text-[22px] sm:text-[25px] font-bold text-ink">
                {s5.h3Withdraw}
              </h3>
              <ReadMoreClamp text={s5.withdrawIntro} className="mt-3" />

              <div
                data-reveal-grid
                className="mt-6 flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5"
              >
                {s5.withdrawSteps.map((step) => (
                  <div key={step.num} className="pt-3.5 border-t border-gold/40">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-gold">{step.num}</span>
                      <h4 className="text-[14.5px] font-bold text-ink">{step.head}</h4>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted prose-justified">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <h3 className="text-[22px] sm:text-[25px] font-bold text-ink">
                {s5.h3Cond}
              </h3>
              <ReadMoreClamp text={s5.condIntro} className="mt-3" />

              <DataTable
                headers={s5.condHeaders}
                rows={s5.condRows}
                caption={s5.h3Cond}
                compact
                className="mt-6"
              />

              <div className="mt-5 flex-1 surface-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-gold">
                      <ShieldCheck className="w-4 h-4" />
                      VERIFIED ACCOUNT MATCH POLICY
                    </span>
                    <span className="text-[11px] font-bold text-coral">
                      0 BAHT FEE · 1-5 MIN
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-muted prose-justified">
                    Every withdrawal returns to the exact Bank Account or True Money Wallet linked under the registered member name, keeping funds within the verified account owner&apos;s rail.
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-hairline grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-dim">
                      MIN WITHDRAWAL
                    </div>
                    <div className="mt-0.5 text-[15px] font-bold text-ink">100 baht</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-dim">
                      MAX PER REQUEST
                    </div>
                    <div className="mt-0.5 text-[15px] font-bold text-ink">200,000 baht</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-dim">
                      SETTLEMENT TIME
                    </div>
                    <div className="mt-0.5 text-[15px] font-bold text-goldLight">
                      1 to 5 minutes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: FULL-BLEED BET BOOST KINETIC STAGE + CUSTOM STEPPER (ZERO NATIVE SPINNER!) */}
      <section id="bet-boost" className="relative overflow-hidden bg-plum border-b border-hairline">
        <div className="relative py-16 sm:py-20 overflow-hidden border-b border-hairline">
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/bet-boost.jpg"
              alt="Ufa Football Bet Boost metallic stadium stage"
              className="absolute right-0 top-1/2 -translate-y-1/2 h-[112%] w-auto max-w-[54%] object-contain object-right opacity-90"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(92deg, rgba(16,11,28,1) 0%, rgba(16,11,28,0.95) 48%, rgba(16,11,28,0.28) 72%, rgba(16,11,28,0.05) 100%)',
              }}
            />
          </div>

          <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <SectionKicker
                icon={Zap}
                label="1 TO 12 SELECTIONS · 10 TO 20,000 BAHT"
                tone="coral"
              />
              <h2
                data-mask-heading
                className="mt-3 text-[28px] sm:text-[38px] font-extrabold tracking-tight text-ink"
              >
                What is Ufa Football <span className="text-gold-metallic">Bet Boost?</span>
              </h2>
              <ReadMoreClamp text={s6.body} className="mt-4" />

              {/* Custom Sleek Bet Boost Equation Row (Exact Figma layout + Custom −/+ Stepper, ZERO ugly white spinner!) */}
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {/* Clean Figma-Matched Dark-Plum & Gold Stake Stepper */}
                <div className="flex-1 rounded-xl bg-amethyst/90 border border-gold/45 p-3.5 text-center flex flex-col justify-center">
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-gold">
                    STAKE
                  </div>
                  <div className="mt-1.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepStake(-10)}
                      aria-label="Decrease stake"
                      className="w-6 h-6 rounded-md bg-obsidian border border-hairlineHi text-gold hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-[19px] font-extrabold text-ink min-w-[44px]">
                      {clampedStake.toLocaleString('en-US')}฿
                    </span>
                    <button
                      type="button"
                      onClick={() => stepStake(10)}
                      aria-label="Increase stake"
                      className="w-6 h-6 rounded-md bg-obsidian border border-hairlineHi text-gold hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="mt-1 text-[11px] text-dim">Min 10 baht</div>
                </div>

                <span className="hidden sm:inline text-coral font-bold text-lg">×</span>

                {BOOST_PICKS.map((pick, idx) => {
                  const isOn = activePicks[idx];
                  return (
                    <React.Fragment key={pick.p}>
                      <button
                        type="button"
                        onClick={() => togglePick(idx)}
                        className={`flex-1 rounded-xl p-3.5 text-center flex flex-col justify-center border transition-all duration-200 ${
                          isOn
                            ? 'bg-amethyst/90 border-gold/45 hover:border-gold shadow-md shadow-black/30'
                            : 'bg-obsidian/55 border-hairline opacity-45 hover:opacity-75'
                        }`}
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim">
                          {pick.p}
                        </div>
                        <div className="mt-1 text-[20px] font-extrabold text-ink">
                          {pick.boost.toFixed(2)}
                        </div>
                        <div className="mt-0.5 text-[11px] text-dim">
                          Std {pick.std.toFixed(2)}
                        </div>
                      </button>
                      {idx < 2 ? (
                        <span className="hidden sm:inline text-coral font-bold text-lg">×</span>
                      ) : null}
                    </React.Fragment>
                  );
                })}

                <span className="hidden sm:inline text-gold font-bold text-lg">=</span>

                <div className="flex-1 rounded-xl bg-gold-metallic p-3.5 text-center flex flex-col justify-center text-obsidian shadow-lg shadow-gold/20">
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] opacity-80">
                    BOOSTED PAYOUT
                  </div>
                  <div className="mt-1 text-[20px] font-extrabold leading-tight">
                    {boostReturn}฿
                  </div>
                  <div className="mt-0.5 text-[11px] font-bold">+{boostDelta}฿ boost</div>
                </div>
              </div>

              {/* Standard vs Boosted Comparison Bar + Animated Curved ↗ Arrow */}
              <div className="mt-4 rounded-xl bg-obsidian/85 border border-hairlineHi p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-semibold uppercase tracking-[0.1em]">
                  <span className="text-muted">
                    STANDARD ({stdReturn} BAHT) VS. BET BOOST ({boostReturn} BAHT)
                  </span>
                  <span className="inline-flex items-center gap-2 text-coral font-bold">
                    <svg
                      width="44"
                      height="16"
                      viewBox="0 0 44 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        data-draw-line
                        d="M2 13 C 14 12, 26 9, 40 3"
                        stroke="#FF4B6E"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        data-draw-line
                        d="M34 2 L41 3 L37 9"
                        stroke="#FF4B6E"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>+{boostDelta} BAHT</span>
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded-full bg-amethyst overflow-hidden">
                    <div
                      data-bar-fill
                      className="h-full rounded-full bg-[#634A99] transition-[width] duration-300 ease-out"
                      style={{ width: `${stdBarPct}%` }}
                    />
                  </div>
                  <div className="h-2 rounded-full bg-amethyst overflow-hidden">
                    <div
                      data-bar-fill
                      className="h-full rounded-full bg-gradient-to-r from-coral via-gold to-goldLight w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s6.h3Eligible}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s6.eligibleIntro}
          </p>
          <DataTable
            headers={s6.eligibleHeaders}
            rows={s6.eligibleRows}
            caption={s6.h3Eligible}
            className="mt-6"
          />

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s6.h3Calc}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s6.calcIntro}
          </p>

          <div
            data-reveal-grid
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          >
            {s6.calcSteps.map((step) => (
              <div key={step.num} className="pt-4 border-t border-gold/45">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                  STEP {step.num}
                </div>
                <h4 className="mt-1.5 text-[15px] font-bold text-ink">{step.head}</h4>
                <ReadMoreClamp text={step.desc} compact className="mt-2" />
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-gold/40 bg-amethyst/65 p-5 sm:p-6">
            <p className="text-[14.5px] leading-[1.72] text-ink prose-justified">
              {s6.calcExample}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 07: FOOTBALL NEWS + 9-MATCH OUTCOMES DONUT & STACKED BAR */}
      <section id="news" className="bg-aubergine border-b border-hairline">
        <div className="relative overflow-hidden py-16 sm:py-20 border-b border-hairline">
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/football-news.jpg"
              alt="Ufa football news matchday celebration"
              className="w-full h-full object-cover object-center opacity-70"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(16,11,28,0.88) 0%, rgba(16,11,28,0.58) 55%, rgba(16,11,28,0.84) 100%)',
              }}
            />
          </div>

          <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <SectionKicker
                  icon={Newspaper}
                  label="BOXING DAY EDITION · 26 DEC 2026"
                  tone="coral"
                />
                <h2
                  data-mask-heading
                  className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
                >
                  What <span className="text-gold-metallic">Football News</span> is Available on Ufa?
                </h2>
                <ReadMoreClamp text={s7.intro} className="mt-4" />
              </div>

              <div data-slide-x className="lg:col-span-6">
                <div className="surface-card-gold rounded-2xl p-6 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-gold">{TRENDING_SCORES[0].tag}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-coral/15 text-coral border border-coral/35">
                      {TRENDING_SCORES[0].score}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[21px] sm:text-[24px] font-extrabold text-ink">
                    {leadStory.head}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-muted prose-justified">
                    {leadStory.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s7.h3Trending}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s7.trendingIntro}
          </p>

          <div
            data-reveal-grid
            className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {secondaryStories.map((story, idx) => {
              const meta = TRENDING_SCORES[idx + 1] || { tag: 'RESULT', score: 'FT' };
              return (
                <article
                  key={story.head}
                  className="surface-card rounded-2xl p-5 flex flex-col justify-between hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold uppercase tracking-[0.12em]">
                      <span className="text-gold">{meta.tag}</span>
                      <span className="text-coral">{meta.score}</span>
                    </div>
                    <h4 className="mt-3 text-[16px] font-bold text-ink leading-snug">
                      {story.head}
                    </h4>
                    <ReadMoreClamp text={story.desc} compact className="mt-2" />
                  </div>
                </article>
              );
            })}
          </div>

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s7.h3Finished}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s7.finishedIntro}
          </p>

          {/* EXACT 1-TO-1 FIGMA: Interactive 9-Match Outcomes Donut + 100% Stacked Bar */}
          <div
            data-slide-x
            className="mt-6 surface-card rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row items-center gap-6 lg:gap-8"
          >
            <InteractiveDonut
              segments={OUTCOME_SEGS}
              totalValue="9"
              totalLabel="MATCHES"
              size={104}
              strokeW={12}
              activeIndex={activeOutcome}
              onHoverIndex={setActiveOutcome}
            />

            <div className="flex-1 w-full">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                RESULT DISTRIBUTION ACROSS 9 FINISHED MATCHES (DEC 2026)
              </div>
              <div className="mt-3 h-3.5 rounded-full bg-obsidian overflow-hidden flex gap-0.5">
                {OUTCOME_SEGS.map((seg, idx) => (
                  <div
                    key={seg.label}
                    data-bar-fill
                    onMouseEnter={() => setActiveOutcome(idx)}
                    onMouseLeave={() => setActiveOutcome(null)}
                    className={`h-full cursor-pointer transition-opacity duration-200 ${
                      idx === 0 ? 'rounded-l-full' : idx === 2 ? 'rounded-r-full' : ''
                    }`}
                    style={{
                      width: seg.pct,
                      backgroundColor: seg.color,
                      opacity: activeOutcome !== null && activeOutcome !== idx ? 0.32 : 1,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-muted">
                {OUTCOME_SEGS.map((seg, idx) => (
                  <button
                    key={seg.label}
                    type="button"
                    onMouseEnter={() => setActiveOutcome(idx)}
                    onMouseLeave={() => setActiveOutcome(null)}
                    className={`inline-flex items-center gap-2 transition-colors ${
                      activeOutcome === idx ? 'text-ink font-semibold' : ''
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span>{seg.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-6 lg:pl-6 lg:border-l lg:border-hairlineHi shrink-0">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim">
                  TOTAL GOALS
                </div>
                <div
                  data-count-to="32"
                  className="text-[28px] font-extrabold leading-tight text-gold"
                >
                  32
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim">
                  WIDEST MARGIN
                </div>
                <div className="text-[16px] font-bold text-coral mt-1">BHA 4-0 FUL</div>
              </div>
            </div>
          </div>

          <PaginatedTable
            headers={s7.finishedHeaders}
            rows={allFinishedRows}
            pageSize={5}
            itemLabel="finished matches"
            badgeCol={6}
            fadeFrom="#160F29"
            className="mt-6"
          />
        </div>
      </section>

      {/* SECTION 08: UPCOMING EVENTS & BONUSES */}
      <section id="events" className="bg-plum border-b border-hairline">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <SectionKicker icon={Calendar} label="DEC 2026 - JAN 2027 SCHEDULE" />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            {s8.h2Events}
          </h2>
          <ReadMoreClamp text={s8.eventsIntro} className="mt-4" />

          <h3 className="mt-10 text-[22px] sm:text-[25px] font-bold text-ink">
            {s8.h3Featured}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s8.featuredIntro}
          </p>
          <DataTable
            headers={s8.eventsHeaders}
            rows={s8.eventsRows}
            caption={s8.h3Featured}
            badgeCol={4}
            className="mt-6"
          />
        </div>

        {/* FULL-BLEED BONUSES TROPHY STAGE */}
        <div
          id="bonuses"
          className="relative overflow-hidden border-t border-gold/30 py-16 sm:py-20"
        >
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/bonuses-stage.jpg"
              alt="Ufa bonuses and jackpot prizes showcase"
              className="w-full h-full object-cover object-center opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,11,28,0.92) 0%, rgba(16,11,28,0.74) 50%, rgba(16,11,28,0.95) 100%)',
              }}
            />
          </div>

          <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <SectionKicker
              icon={Gift}
              label="PROMOTIONS, JACKPOTS & VIP REWARDS"
              tone="coral"
            />
            <h2
              data-mask-heading
              className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
            >
              Which <span className="text-gold-metallic">Bonuses</span> are Available on Ufa?
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-muted prose-justified">
              {s8.bonusesIntro}
            </p>

            <div
              data-reveal-grid
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
            >
              {s8.bonusItems.map((item, idx) => {
                const b = BONUS_BADGES[idx] || {
                  kicker: 'BONUS',
                  stat: 'UFA',
                  tone: 'text-gold',
                };
                return (
                  <SpotlightCard
                    key={item.head}
                    className={`rounded-2xl bg-[#140D26]/94 p-5 backdrop-blur-md flex flex-col hover:-translate-y-0.5 ${
                      idx === 1 ? 'border-coral/45' : ''
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-dim">
                      {b.kicker}
                    </div>
                    <div className={`mt-2 text-[26px] font-extrabold leading-none ${b.tone}`}>
                      {b.stat}
                    </div>
                    <h3 className="mt-3 text-[16px] font-bold text-ink">{item.head}</h3>
                    <ReadMoreClamp text={item.desc} compact className="mt-2" />
                  </SpotlightCard>
                );
              })}
            </div>

            <SectionDivider className="my-14" />

            <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
              {s8.h3BonusCond}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
              {s8.bonusCondIntro}
            </p>
            <DataTable
              headers={s8.bonusHeaders}
              rows={s8.bonusRows}
              caption={s8.h3BonusCond}
              className="mt-6"
            />
          </div>
        </div>
      </section>
    </>
  );
}
