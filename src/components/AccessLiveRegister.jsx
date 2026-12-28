'use client';

import React, { useState } from 'react';
import {
  Globe,
  ShieldCheck,
  Smartphone,
  Download,
  Lock,
  Radio,
  UserPlus,
  CheckCircle2,
  Languages,
  Check,
  X,
  ArrowRight,
  Monitor,
  Building2,
} from 'lucide-react';
import {
  ReadMoreClamp,
  SectionDivider,
  SectionKicker,
  MirageScrollTrack,
  DataTable,
  PaginatedTable,
  TextWithAnchor,
} from './Primitives';

const LANG_CHIPS = [
  'TH Thai',
  'EN English',
  'ID Indonesian',
  'KM Khmer',
  'MY Burmese',
  'VI Vietnamese',
  'LO Lao',
  'FIL Filipino',
  'KO Korean',
  'ZH Chinese',
  'JA Japanese',
  'FR French',
  'ES Spanish',
  'RU Russian',
  'PT Portuguese',
];

const LANG_DONUT_SEGS = [
  { label: 'Southeast Asia', val: 6, color: '#E5BA5A' },
  { label: 'Europe', val: 4, color: '#634A99' },
  { label: 'East Asia', val: 3, color: '#FF4B6E' },
  { label: 'Thai (Primary)', val: 1, color: '#F6DC8C' },
  { label: 'English', val: 1, color: '#9A7228' },
];

const LANG_CARD_COUNTS = [
  'PRIMARY · 1',
  'GLOBAL · 1',
  '6 LANGUAGES',
  '3 LANGUAGES',
  '4 LANGUAGES',
];

function LanguageDonutSvg() {
  const size = 140;
  const strokeW = 16;
  const r = (size - strokeW) / 2;
  const circ = 2 * Math.PI * r;
  const total = 15;
  let acc = 0;

  return (
    <div className="relative w-[140px] h-[140px] shrink-0 flex items-center justify-center">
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
        {LANG_DONUT_SEGS.map((seg) => {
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
        <span
          data-count-to="15"
          className="text-[28px] font-extrabold leading-none text-ink"
        >
          15
        </span>
        <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold">
          LANGUAGES
        </span>
      </div>
    </div>
  );
}

export default function AccessLiveRegister({ data }) {
  const { s2, s3, s4 } = data;
  const [selectedLangChip, setSelectedLangChip] = useState('TH Thai');

  const allLiveRows = [...s3.liveRowsP1, ...s3.liveRowsP2];
  const featuredLiveCards = [
    {
      league: 'PREMIER LEAGUE',
      time: '29 DEC · 19:30 GMT',
      match: 'Hull City vs Leeds United',
      status: 'Not started',
    },
    {
      league: 'PREMIER LEAGUE',
      time: '29 DEC · 20:15 GMT',
      match: 'Everton vs Manchester City',
      status: 'Not started',
    },
    {
      league: 'PREMIER LEAGUE',
      time: '30 DEC · 20:15 GMT',
      match: 'Aston Villa vs Liverpool',
      status: 'Not started',
    },
  ];

  const restrictionIcons = [ShieldCheck, Globe, Monitor, Smartphone, Building2];

  return (
    <>
      {/* SECTION 02: EXACT 1-TO-1 FIGMA ASYMMETRIC ACCESS GATEWAY + OFFICIAL DOMAIN SPOTLIGHT */}
      <section id="access" className="bg-aubergine border-b border-hairline">
        {/* PART A: ASYMMETRIC 2-COLUMN GATEWAY SPLIT (H2 + Channel Pills Left | Table Right!) */}
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <SectionKicker
                icon={Monitor}
                label="OFFICIAL WEBSITE · ANDROID APK · IOS APP"
                tone="gold"
              />
              <h2
                data-mask-heading
                className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
              >
                How can Users <span className="text-gold-metallic">Access Ufa?</span>
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.75] text-muted prose-justified">
                {s2.intro}
              </p>

              {/* Inline Channel Pills (exact Figma Part A - zero nested cards) */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {[
                  { Icon: Globe, label: 'Web Browser', tone: 'text-gold border-gold/45' },
                  { Icon: Smartphone, label: 'Android APK', tone: 'text-coral border-coral/45' },
                  { Icon: Smartphone, label: 'iOS App', tone: 'text-goldLight border-gold/35' },
                ].map(({ Icon, label, tone }) => (
                  <span
                    key={label}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold bg-amethyst border ${tone}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <DataTable
                headers={s2.accessHeaders}
                rows={s2.accessRows}
                caption={s2.h2}
                dotColors={['#E5BA5A', '#FF4B6E', '#F6DC8C']}
              />
            </div>
          </div>
        </div>

        {/* PART B: EXACT 1-TO-1 FULL-BLEED OFFICIAL DOMAIN SPOTLIGHT STRIP (OBSIDIAN · ZERO BOX-IN-BOX!) */}
        <div className="bg-obsidian border-y border-gold/35 py-14">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: H3 + 3-line Clamped Read more + Single Ultra-Clean Spotlight Pill */}
              <div data-slide-x="left" className="lg:col-span-6">
                <h3 className="text-[22px] sm:text-[26px] font-bold text-ink">
                  {s2.h3Address}
                </h3>
                <ReadMoreClamp text={s2.addressBody} className="mt-3" />

                <div className="mt-5 rounded-full bg-amethyst border border-gold/55 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xl shadow-black/50">
                  <div className="flex items-center gap-2.5">
                    <Lock className="w-4 h-4 text-gold shrink-0" />
                    <span className="text-[17px] sm:text-[19px] font-bold tracking-tight text-ink">
                      https://ufainc.
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-gold/15 text-goldLight border border-gold/45">
                      EXACT OFFICIAL DOMAIN
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-coral/15 text-coral border border-coral/45">
                      18+ VERIFIED
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Open 2-Column Hairline Authenticity Check (EXACT Figma - ZERO nested card boxes!) */}
              <div
                data-reveal-grid
                className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-0"
              >
                <div className="sm:pr-7">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                    OFFICIAL SIGNALS
                  </div>
                  <ul className="mt-4 space-y-3 text-[14px] text-muted">
                    {[
                      'Type Ufainc. directly in browser bar',
                      '18+ age notice visible at top of page',
                      'Bookmark verified URL for repeat visits',
                    ].map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:pl-7 sm:border-l sm:border-hairlineHi">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                    COPYCAT RISKS
                  </div>
                  <ul className="mt-4 space-y-3 text-[14px] text-muted">
                    {[
                      'Random digits added to domain name',
                      'Search ads or chat-forwarded links',
                      'Unofficial APK files sent via chat',
                    ].map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <X className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART C: CONNECTED FLOW (01 -> 02 -> 03 / 04 -> 05 -> 06) + 5-ICON RESTRICTIONS */}
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16">
          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s2.h3Work}
          </h3>
          <ReadMoreClamp text={s2.workIntro} className="mt-3" />

          {[0, 3].map((rowStart) => (
            <div
              key={rowStart}
              data-reveal-grid
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {s2.workSteps.slice(rowStart, rowStart + 3).map((step, j) => (
                <div key={step.num} className="relative pt-4 border-t-2 border-gold/55">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          rowStart === 0 && j === 0
                            ? 'bg-gold-metallic text-obsidian'
                            : 'bg-amethystHi border border-gold/40 text-gold'
                        }`}
                      >
                        {step.num}
                      </span>
                      <h4 className="text-[15.5px] font-bold text-ink">{step.head}</h4>
                    </div>
                    {j < 2 ? (
                      <ArrowRight className="hidden md:block w-4 h-4 text-gold/60 shrink-0" />
                    ) : null}
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-muted prose-justified">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          ))}

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s2.h3Restrictions}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s2.restrictionsIntro}
          </p>

          <div
            data-reveal-grid
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          >
            {s2.restrictions.map((item, i) => {
              const Icon = restrictionIcons[i] || ShieldCheck;
              const isAge = i === 0;
              return (
                <div
                  key={item.head}
                  className={`pt-4 border-t-2 ${
                    isAge ? 'border-coral/65' : 'border-gold/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${isAge ? 'text-coral' : 'text-gold'}`}
                    />
                    <h4 className="text-[14.5px] font-bold text-ink">{item.head}</h4>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-muted prose-justified">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02B: APPLE-STYLE 3-COLUMN EQUAL-HEIGHT MOBILE APP CENTERPIECE & 7-STEP INSTALLATION */}
      <section className="bg-plum border-b border-hairline py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <SectionKicker icon={Smartphone} label="OFFICIAL ANDROID & IOS APPLICATION" />

          <div
            data-reveal-grid
            className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
          >
            <div className="lg:col-span-4 flex flex-col justify-between surface-card rounded-2xl p-6">
              <div>
                <h3 className="text-[22px] font-bold text-ink">{s2.h3AppWork}</h3>
                <ReadMoreClamp text={s2.appWorkBody} className="mt-3.5" />
              </div>
              <div className="mt-6 pt-5 border-t border-hairline space-y-3">
                <div className="flex items-start gap-2.5 text-[13.5px]">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-ink">Account Login: </span>
                    <span className="text-muted">Same username and password as browser</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-[13.5px]">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-ink">Wallet &amp; History: </span>
                    <span className="text-muted">Shared balance, deposits, and betting log</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-gold/35 bg-obsidian min-h-[360px] flex flex-col justify-between p-5 group">
              <img
                src="/images/mobile-app.jpg"
                alt="Ufa official Android and iOS mobile app handset"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="relative flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-[0.14em] bg-obsidian/85 border border-gold/40 text-goldLight">
                  OFFICIAL UFA MOBILE APP
                </span>
              </div>
              <div className="relative mt-auto rounded-xl bg-obsidian/90 backdrop-blur-md border border-gold/35 px-4 py-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                <span className="text-goldLight">ANDROID APK + IOS</span>
                <span className="text-coral">ONE SHARED WALLET</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between surface-card rounded-2xl p-6">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                  DIRECT INSTALLATION &amp; VERIFICATION
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3">
                  <a
                    href="#app-steps"
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-gold-metallic text-obsidian font-bold text-[14px] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Android APK
                    </span>
                    <span className="text-[10.5px] uppercase tracking-wider opacity-85">
                      OFFICIAL UFAINC.
                    </span>
                  </a>
                  <a
                    href="#app-steps"
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-amethystHi border border-hairlineHi text-ink font-semibold text-[14px] hover:border-gold/55 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-gold" />
                      Install iOS App
                    </span>
                    <span className="text-[10.5px] uppercase tracking-wider text-dim">
                      APP STORE / LINK
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-gold/30">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[15.5px] font-bold text-ink flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                    <span>{s2.h4AppSafe}</span>
                  </h4>
                  <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold bg-gold/15 text-goldLight border border-gold/40">
                    OTP VERIFIED
                  </span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-muted prose-justified">
                  {s2.appSafeBody}
                </p>
              </div>
            </div>
          </div>

          <SectionDivider className="my-14" />

          <div id="app-steps">
            <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
              {s2.h3AppDownload}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
              {s2.appDownloadIntro}
            </p>

            <div
              data-reveal-grid
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-7"
            >
              {s2.appDownloadSteps.map((step, i) => (
                <div
                  key={step.num}
                  className={`pt-4 border-t ${i < 4 ? 'border-gold/45' : 'border-coral/45'}`}
                >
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
          </div>
        </div>
      </section>

      {/* SECTION 03: LIVE FOOTBALL MATCHES, LEAGUES & SCORE TRACKING */}
      <section id="live-football" className="bg-aubergine border-b border-hairline py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <SectionKicker icon={Radio} label="BROADCAST SCOREBOARD HUD · GMT" tone="coral" />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            Which Football Matches are Available <span className="text-gold-metallic">Live on Ufa?</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-muted prose-justified">
            {s3.intro}
          </p>

          <div
            data-reveal-grid
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {featuredLiveCards.map((card) => (
              <div
                key={card.match}
                className="surface-card rounded-2xl p-5 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                  <span className="text-gold">{card.league}</span>
                  <span className="text-coral">{card.time}</span>
                </div>
                <div className="mt-2.5 text-[16.5px] font-bold text-ink">{card.match}</div>
                <div className="mt-1 text-[12px] text-dim">Status: {card.status}</div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    ['1', 'Home'],
                    ['X', 'Draw'],
                    ['2', 'Away'],
                  ].map(([code, lbl]) => (
                    <div
                      key={code}
                      className="rounded-lg bg-obsidian/80 border border-hairline px-2.5 py-2 flex items-center justify-between text-[12px]"
                    >
                      <span className="text-dim font-semibold">{code}</span>
                      <span className="text-goldLight font-semibold">{lbl}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <PaginatedTable
            headers={s3.liveHeaders}
            rows={allLiveRows}
            pageSize={5}
            itemLabel="upcoming live fixtures (GMT)"
            filters={['All Fixtures', 'Premier League', 'La Liga', 'Serie A']}
            filterCol={0}
            fadeFrom="#160F29"
            className="mt-7"
          />

          <SectionDivider className="my-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col">
              <h3 className="text-[22px] sm:text-[25px] font-bold text-ink">
                {s3.h3Leagues}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted prose-justified">
                {s3.leaguesIntro}
              </p>

              <div className="mt-6 flex-1 rounded-2xl border border-hairline bg-plum/85 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-amethyst border-b border-gold/30">
                      {s3.leaguesHeaders.map((h) => (
                        <th
                          key={h}
                          className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline/75">
                    {s3.leaguesRows.map((row) => {
                      const clubs = Number(row[2]) || 18;
                      const pct = Math.round((clubs / 20) * 100);
                      return (
                        <tr key={row[0]} className="hover:bg-amethyst/40 transition-colors">
                          <td className="px-5 py-3.5 text-[14px] font-semibold text-ink">
                            {row[0]}
                          </td>
                          <td className="px-5 py-3.5 text-[14px] text-muted">{row[1]}</td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <span className="text-[14px] font-bold text-gold w-6">
                                {row[2]}
                              </span>
                              <div className="flex-1 h-1.5 rounded-full bg-obsidian overflow-hidden max-w-[96px]">
                                <div
                                  data-bar-fill
                                  className="h-full rounded-full bg-gradient-to-r from-coral to-gold"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <h3 className="text-[22px] sm:text-[25px] font-bold text-ink">
                {s3.h3Follow}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted prose-justified">
                {s3.followBody}
              </p>

              <div
                data-slide-x
                className="mt-6 flex-1 surface-card-gold rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                      PREMIER LEAGUE · 29 DEC · 19:30 GMT
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-coral/15 text-coral border border-coral/35">
                      MATCH CENTER
                    </span>
                  </div>
                  <div className="mt-4 text-[22px] font-extrabold text-ink">
                    Hull City vs Leeds United
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[
                      { k: 'HOME (1)', v: 'Hull City' },
                      { k: 'DRAW (X)', v: 'Draw' },
                      { k: 'AWAY (2)', v: 'Leeds United' },
                    ].map((opt) => (
                      <div
                        key={opt.k}
                        className="rounded-xl bg-obsidian/85 border border-hairline px-3.5 py-3 text-center"
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-dim">
                          {opt.k}
                        </div>
                        <div className="mt-1 text-[14px] font-bold text-goldLight">
                          {opt.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-hairline space-y-2.5 text-[13px]">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold/15 text-goldLight border border-gold/35">
                      PRE-MATCH
                    </span>
                    <span className="text-muted">
                      Running score and match clock activate at 7:30 pm GMT
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-coral/15 text-coral border border-coral/35">
                      MARKETS
                    </span>
                    <span className="text-muted">
                      1X2, Asian Handicap, Over/Under, and BTTS update in real time
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: REGISTRATION, REQUIREMENTS & VISUAL 15-LANGUAGE REGIONAL DONUT DASHBOARD */}
      <section id="register" className="bg-plum border-b border-hairline py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <SectionKicker
            icon={UserPlus}
            label="SINGLE-FORM 6-STEP ONBOARDING · 18+ VERIFIED"
          />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            {s4.h2}
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-muted prose-justified">
            {s4.intro}
          </p>

          {/* Masked SMS OTP Verification Console */}
          <div
            data-slide-x
            className="mt-8 surface-card-gold rounded-2xl p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          >
            <div className="max-w-md">
              <div className="text-[19px] font-bold text-ink">
                One Form. One Verified Account.
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted">
                Username, password, phone OTP, and linked bank account or True Money Wallet verified on a single page.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between gap-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] mb-2">
                <span className="text-dim">SMS ONE-TIME PASSWORD VERIFICATION</span>
                <span className="text-gold">OTP CONFIRMED ✓</span>
              </div>
              <div className="flex items-center gap-2">
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                  <div
                    key={idx}
                    className="w-10 h-11 rounded-lg bg-obsidian border border-hairlineHi flex items-center justify-center text-[18px] font-bold text-gold"
                  >
                    •
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6 Verbatim Registration Steps */}
          <div
            data-reveal-grid
            className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8"
          >
            {s4.steps.map((step) => (
              <div key={step.num} className="pt-4 border-t border-hairlineHi">
                <div className="text-[30px] font-extrabold leading-none text-gold/45">
                  {step.num}
                </div>
                <h3 className="mt-2 text-[16px] font-bold text-ink">{step.head}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-muted prose-justified">
                  <TextWithAnchor text={step.desc} anchor={s4.anchor} href="#register" />
                </p>
              </div>
            ))}
          </div>

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s4.h3Req}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s4.reqIntro}
          </p>

          <div
            data-reveal-grid
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7"
          >
            {s4.reqs.map((req) => (
              <div key={req.head} className="pt-4 border-t border-gold/40">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <h4 className="text-[15.5px] font-bold text-ink">{req.head}</h4>
                </div>
                <p className="mt-2 text-[14px] leading-[1.65] text-muted prose-justified">
                  {req.desc}
                </p>
              </div>
            ))}
          </div>

          <SectionDivider className="my-14" />

          {/* H3: Which Languages does Ufa Support? - EXACT 1-TO-1 FIGMA FLUSH DONUT DASHBOARD */}
          <SectionKicker icon={Languages} label="14 INTERFACE LANGUAGES + FILIPINO" />
          <h3 data-mask-heading className="mt-2 text-[22px] sm:text-[26px] font-bold text-ink">
            {s4.h3Lang}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s4.langIntro}
          </p>

          <MirageScrollTrack fadeFrom="#100B1C" className="mt-6">
            {LANG_CHIPS.map((chip) => {
              const active = selectedLangChip === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setSelectedLangChip(chip)}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-gold-metallic text-obsidian shadow-md shadow-gold/20'
                      : 'bg-amethyst/80 text-muted border border-hairline hover:border-gold/50 hover:text-ink'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </MirageScrollTrack>

          {/* Flush Full-Height Left Donut Card + Right 2-Row Language Cards (0px vertical mismatch!) */}
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div
              data-slide-x="left"
              className="lg:col-span-4 surface-card-gold rounded-2xl p-6 flex flex-col items-center justify-between gap-5"
            >
              <LanguageDonutSvg />
              <div className="w-full space-y-2.5">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold">
                  REGIONAL COVERAGE
                </div>
                {LANG_DONUT_SEGS.map((seg) => (
                  <div
                    key={seg.label}
                    className="flex items-center justify-between text-[13px]"
                  >
                    <span className="inline-flex items-center gap-2 text-muted">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: seg.color }}
                      />
                      <span>{seg.label}</span>
                    </span>
                    <span className="font-bold text-ink">{seg.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-4 justify-between">
              <div
                data-reveal-grid
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1"
              >
                {s4.langs.slice(0, 3).map((group, i) => (
                  <div
                    key={group.head}
                    className="surface-card rounded-2xl p-5 flex flex-col"
                  >
                    <span className="self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-obsidian border border-gold/45 text-gold">
                      {LANG_CARD_COUNTS[i]}
                    </span>
                    <h4 className="mt-2.5 text-[15.5px] font-bold text-ink">{group.head}</h4>
                    <p className="mt-2 text-[13px] leading-[1.62] text-muted prose-justified">
                      {group.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div
                data-reveal-grid
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1"
              >
                {s4.langs.slice(3, 5).map((group, idx) => (
                  <div
                    key={group.head}
                    className="surface-card rounded-2xl p-5 flex flex-col"
                  >
                    <span className="self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-obsidian border border-gold/45 text-gold">
                      {LANG_CARD_COUNTS[idx + 3]}
                    </span>
                    <h4 className="mt-2.5 text-[15.5px] font-bold text-ink">{group.head}</h4>
                    <p className="mt-2 text-[13px] leading-[1.62] text-muted prose-justified">
                      {group.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
