'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Wallet,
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
  { label: '6 Away Wins (Leading)', val: 6, color: '#FF4B6E' },
  { label: '2 Draws', val: 2, color: '#634A99' },
  { label: '1 Home Win', val: 1, color: '#E5BA5A' },
];

function OutcomesDonutSvg() {
  const size = 100;
  const strokeW = 12;
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const total = 9;
  let acc = 0;

  return (
    <div className="relative w-[100px] h-[100px] shrink-0 flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#2E214D"
          strokeWidth={strokeW}
          opacity="0.45"
        />
        {OUTCOME_SEGS.map((seg) => {
          const len = (seg.val / total) * circ - 3;
          const offset = -acc;
          acc += (seg.val / total) * circ;
          return (
            <circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeW}
              strokeDasharray={`${Math.max(4, len)} ${circ}`}
              strokeDashoffset={offset}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span data-count-to="9" className="text-[22px] font-extrabold leading-none text-ink">
          9
        </span>
        <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-gold">
          MATCHES
        </span>
      </div>
    </div>
  );
}

export default function PaymentsBoostNewsEvents({ data }) {
  const { s5, s6, s7, s8 } = data;
  // Custom interactive Bet Boost stake control (ZERO ugly native white browser spinner!)
  const [stake, setStake] = useState(10);
  const clampedStake = Number.isFinite(stake) ? Math.min(20000, Math.max(10, stake)) : 10;
  const stdCombined = 2.0 * 1.7 * 1.9; // 6.46 exact doc
  const boostCombined = 2.1 * 1.8 * 2.0; // 7.56 exact doc
  const stdReturn = (clampedStake * stdCombined).toFixed(2);
  const boostReturn = (clampedStake * boostCombined).toFixed(2);
  const boostDelta = (clampedStake * (boostCombined - stdCombined)).toFixed(2);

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

          {/* 100% Content-Driven Fintech Money-Flow Schematic */}
          <div
            data-slide-x
            className="mt-8 rounded-2xl border border-hairline bg-plum/85 p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center">
              <div className="lg:col-span-3 rounded-xl bg-amethyst/80 border border-hairlineHi p-4">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold">
                  01 · LINKED MEMBER RAILS
                </div>
                <div className="mt-1.5 text-[16px] font-bold text-ink">
                  Bank Account Transfer &amp; True Money Wallet
                </div>
                <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gold/15 text-goldLight border border-gold/40">
                  0 BAHT FEE
                </div>
              </div>

              <div className="lg:col-span-1 flex flex-col items-center justify-center text-gold gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">1-5 MIN</span>
                <ArrowRight className="w-5 h-5 rotate-90 lg:rotate-0" />
              </div>

              <div className="lg:col-span-3 rounded-xl bg-gradient-to-br from-[#291C4A] to-[#160F29] border border-gold/45 p-4 text-center">
                <img
                  src="/images/ufa-logo.png"
                  alt="Ufa verified hub"
                  className="h-7 w-auto mx-auto object-contain"
                />
                <div className="mt-2 text-[17px] font-extrabold text-goldLight">
                  100 baht min
                </div>
                <div className="mt-1 text-[12px] text-muted">
                  Shared Sportsbook, Live Football &amp; Casino Balance
                </div>
              </div>

              <div className="lg:col-span-1 flex flex-col items-center justify-center text-coral gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">OTP CHECK</span>
                <ArrowRight className="w-5 h-5 rotate-90 lg:rotate-0" />
              </div>

              <div className="lg:col-span-3 rounded-xl bg-amethyst/80 border border-gold/35 p-4">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-coral">
                  03 · VERIFIED PAYOUT
                </div>
                <div className="mt-1.5 text-[17px] font-extrabold text-ink">
                  100 to 200,000 baht
                </div>
                <div className="mt-1 text-[12px] text-muted">
                  Returned to linked bank account or True Money Wallet in 1 to 5 minutes.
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
              className="w-full h-full object-cover object-right opacity-65"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(16,11,28,0.98) 0%, rgba(16,11,28,0.92) 54%, rgba(16,11,28,0.42) 100%)',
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
                {/* Custom Dark-Plum & Gold Stake Stepper */}
                <div className="flex-1 rounded-xl bg-amethyst/90 border border-gold/45 p-3 text-center">
                  <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-gold">
                    STAKE
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1 bg-obsidian rounded-lg border border-hairlineHi px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => stepStake(-10)}
                      aria-label="Decrease stake"
                      className="w-6 h-6 rounded-md bg-amethystHi text-gold hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-[17px] font-extrabold text-ink px-1">
                      {clampedStake.toLocaleString('en-US')}฿
                    </span>
                    <button
                      type="button"
                      onClick={() => stepStake(10)}
                      aria-label="Increase stake"
                      className="w-6 h-6 rounded-md bg-amethystHi text-gold hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="mt-1.5 flex items-center justify-center gap-1">
                    {STAKE_PRESETS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setStake(p)}
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-semibold transition-colors ${
                          clampedStake === p
                            ? 'bg-gold text-obsidian'
                            : 'bg-obsidian/80 text-dim hover:text-goldLight'
                        }`}
                      >
                        {p >= 1000 ? `${p / 1000}k` : p}฿
                      </button>
                    ))}
                  </div>
                </div>

                <span className="hidden sm:inline text-coral font-bold text-lg">×</span>

                {[
                  { p: 'PICK 1', boost: '2.10', std: 'Std 2.00' },
                  { p: 'PICK 2', boost: '1.80', std: 'Std 1.70' },
                  { p: 'PICK 3', boost: '2.00', std: 'Std 1.90' },
                ].map((pick, idx) => (
                  <React.Fragment key={pick.p}>
                    <div className="flex-1 rounded-xl bg-amethyst/85 border border-hairlineHi p-3.5 text-center flex flex-col justify-center">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim">
                        {pick.p}
                      </div>
                      <div className="mt-1 text-[20px] font-extrabold text-ink">
                        {pick.boost}
                      </div>
                      <div className="mt-0.5 text-[11px] text-dim">{pick.std}</div>
                    </div>
                    {idx < 2 ? (
                      <span className="hidden sm:inline text-coral font-bold text-lg">×</span>
                    ) : null}
                  </React.Fragment>
                ))}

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
                      className="h-full rounded-full bg-[#634A99] w-[85%]"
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
                <p className="mt-2 text-[13.5px] leading-[1.65] text-muted prose-justified">
                  {step.desc}
                </p>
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
              className="w-full h-full object-cover object-center opacity-40"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(16,11,28,0.97) 0%, rgba(16,11,28,0.85) 55%, rgba(16,11,28,0.95) 100%)',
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
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-muted prose-justified">
                      {story.desc}
                    </p>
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

          {/* EXACT 1-TO-1 FIGMA: 9-Match Outcomes Donut + 100% Stacked Bar + 32 Goals & BHA 4-0 FUL */}
          <div
            data-slide-x
            className="mt-6 surface-card rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row items-center gap-6 lg:gap-8"
          >
            <OutcomesDonutSvg />

            <div className="flex-1 w-full">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                RESULT DISTRIBUTION ACROSS 9 FINISHED MATCHES (DEC 2026)
              </div>
              <div className="mt-3 h-3.5 rounded-full bg-obsidian overflow-hidden flex gap-0.5">
                <div
                  data-bar-fill
                  className="h-full bg-coral rounded-l-full"
                  style={{ width: '66.67%' }}
                />
                <div
                  data-bar-fill
                  className="h-full bg-[#634A99]"
                  style={{ width: '22.22%' }}
                />
                <div
                  data-bar-fill
                  className="h-full bg-gold rounded-r-full"
                  style={{ width: '11.11%' }}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-5 text-[12.5px] font-medium text-muted">
                {OUTCOME_SEGS.map((seg) => (
                  <span key={seg.label} className="inline-flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span>{seg.label}</span>
                  </span>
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
          <p className="mt-4 text-[15.5px] leading-[1.75] text-muted prose-justified">
            {s8.eventsIntro}
          </p>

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
        <div className="relative overflow-hidden border-t border-gold/30 py-16 sm:py-20">
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/bonuses-stage.jpg"
              alt="Ufa bonuses and jackpot prizes showcase"
              className="w-full h-full object-cover object-center opacity-30"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,11,28,0.92) 0%, rgba(16,11,28,0.84) 50%, rgba(16,11,28,0.98) 100%)',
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
                  <div
                    key={item.head}
                    className={`rounded-2xl p-5 backdrop-blur-md flex flex-col hover:-translate-y-0.5 ${
                      idx === 1 ? 'surface-card border-coral/45' : 'surface-card'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-dim">
                      {b.kicker}
                    </div>
                    <div className={`mt-2 text-[26px] font-extrabold leading-none ${b.tone}`}>
                      {b.stat}
                    </div>
                    <h3 className="mt-3 text-[16px] font-bold text-ink">{item.head}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.62] text-muted prose-justified">
                      {item.desc}
                    </p>
                  </div>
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
