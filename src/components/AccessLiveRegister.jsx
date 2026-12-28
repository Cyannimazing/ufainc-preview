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
import { InteractiveDonut, CopyPillButton } from './InteractiveCharts';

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
  { label: 'Southeast Asia', shortLabel: 'SE ASIA', val: 6, color: '#E5BA5A', cardIdx: 2 },
  { label: 'Europe', shortLabel: 'EUROPE', val: 4, color: '#634A99', cardIdx: 4 },
  { label: 'East Asia', shortLabel: 'EAST ASIA', val: 3, color: '#FF4B6E', cardIdx: 3 },
  { label: 'Thai (Primary)', shortLabel: 'THAI', val: 1, color: '#F6DC8C', cardIdx: 0 },
  { label: 'English', shortLabel: 'ENGLISH', val: 1, color: '#9A7228', cardIdx: 1 },
];

const LANG_CARD_COUNTS = [
  'PRIMARY · 1',
  'GLOBAL · 1',
  '6 LANGUAGES',
  '3 LANGUAGES',
  '4 LANGUAGES',
];

export default function AccessLiveRegister({ data }) {
  const { s2, s3, s4 } = data;
  const [selectedLangChip, setSelectedLangChip] = useState('TH Thai');
  const [activeLangSlice, setActiveLangSlice] = useState(null);
  const [livePickSel, setLivePickSel] = useState([0, 2, 0]);
  const [otpPulseIdx, setOtpPulseIdx] = useState(-1);

  const triggerOtpCascade = () => {
    [0, 1, 2, 3, 4, 5].forEach((i) => {
      setTimeout(() => setOtpPulseIdx(i), i * 85);
    });
    setTimeout(() => setOtpPulseIdx(-1), 720);
  };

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
              <ReadMoreClamp text={s2.intro} className="mt-4" />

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
        <div id="official-address" className="bg-obsidian border-y border-gold/35 py-14">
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
                    <CopyPillButton value="https://ufainc." label="Copy" />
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
                  <ReadMoreClamp text={item.desc} compact className="mt-2" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02B: EXACT 1-TO-1 APPROVED FIGMA 3-COLUMN MOBILE APP HARDWARE STAGE & 7-STEP INSTALLATION */}
      <section id="app-showcase" className="bg-plum border-b border-hairline py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div
            data-reveal-grid
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch"
          >
            {/* Left Column: Razor Top & Bottom Aligned with Center Phone & Right Column */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <SectionKicker icon={Smartphone} label="OFFICIAL ANDROID & IOS APPLICATION" />
                <h3 className="mt-3 text-[22px] sm:text-[25px] font-bold text-ink leading-snug">
                  {s2.h3AppWork}
                </h3>
                <ReadMoreClamp text={s2.appWorkBody} className="mt-3.5" />

                <div className="mt-6 border-t border-hairline divide-y divide-hairline/80 text-[13px]">
                  <div className="py-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                      Account Login
                    </span>
                    <span className="text-muted text-right">Same username &amp; password as browser</span>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                      Wallet &amp; History
                    </span>
                    <span className="text-muted text-right">Shared balance, deposits &amp; betting log</span>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-semibold text-ink shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-coral" />
                      Live Access
                    </span>
                    <span className="text-muted text-right">Sports, live football &amp; casino one tap away</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <a
                  href="#app-steps"
                  className="foil-shimmer flex items-center justify-between px-4 py-3.5 rounded-xl bg-gold-metallic text-obsidian font-bold text-[14px] hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 shadow-lg shadow-gold/20"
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
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-amethystHi border border-hairlineHi text-ink font-semibold text-[14px] hover:border-gold/55 hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200"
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

            {/* Center Column: Tall Titanium Smartphone Monolith Flush Top-to-Bottom */}
            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-gold/35 bg-obsidian min-h-[480px] flex flex-col justify-between p-5 group">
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

            {/* Right Column: Razor Top & Bottom Aligned with Left & Center */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <SectionKicker icon={Download} label="DIRECT INSTALLATION & VERIFICATION" tone="coral" />
                <h3 className="mt-3 text-[22px] sm:text-[25px] font-bold text-ink leading-snug">
                  {s2.h3AppDownload}
                </h3>
                <ReadMoreClamp text={s2.appDownloadIntro} className="mt-3.5" />
              </div>

              <div className="mt-6 surface-card rounded-2xl p-5 border-gold/35">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[15px] font-bold text-ink flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                    <span>{s2.h4AppSafe}</span>
                  </h4>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-obsidian text-goldLight border border-gold/40">
                    OTP VERIFIED
                  </span>
                </div>
                <ReadMoreClamp text={s2.appSafeBody} compact className="mt-2.5" />
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-obsidian border border-gold/40 text-[11px] font-semibold text-goldLight">
                    ✓ Official Ufainc. Only
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-obsidian border border-hairlineHi text-[11px] font-semibold text-goldLight">
                    ✓ Zero Chat Passwords
                  </span>
                </div>
              </div>
            </div>
          </div>

          <SectionDivider className="my-12" />

          {/* EXACT 1-TO-1 FIGMA CONNECTED 7-STEP TIMELINE: Circle + Clean Hairline Rail (ZERO strike-through text!) */}
          <div id="app-steps" className="space-y-8">
            <div
              data-reveal-grid
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {s2.appDownloadSteps.slice(0, 4).map((step, i) => (
                <div key={step.num} className="flex flex-col group">
                  <div className="flex items-center gap-3 mb-3.5">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[11.5px] font-bold shrink-0 transition-all duration-200 group-hover:scale-110 ${
                        i === 0
                          ? 'bg-gold-metallic text-obsidian shadow-md shadow-gold/25'
                          : 'bg-amethystHi border border-gold/50 text-gold group-hover:bg-gold-metallic group-hover:text-obsidian'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex-1 h-px bg-gradient-to-r from-gold/60 via-gold/30 to-transparent"
                    />
                  </div>
                  <h4 className="text-[15.5px] font-bold text-ink group-hover:text-goldLight transition-colors">
                    {step.head}
                  </h4>
                  <ReadMoreClamp text={step.desc} compact className="mt-2" />
                </div>
              ))}
            </div>

            <div
              data-reveal-grid
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {s2.appDownloadSteps.slice(4, 7).map((step, i) => (
                <div key={step.num} className="flex flex-col group">
                  <div className="flex items-center gap-3 mb-3.5">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[11.5px] font-bold shrink-0 transition-all duration-200 group-hover:scale-110 ${
                        i === 2
                          ? 'bg-coral text-ink shadow-md shadow-coral/30'
                          : 'bg-amethystHi border border-coral/50 text-coral group-hover:bg-coral group-hover:text-ink'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex-1 h-px bg-gradient-to-r from-coral/55 via-coral/25 to-transparent"
                    />
                  </div>
                  <h4 className="text-[15.5px] font-bold text-ink group-hover:text-goldLight transition-colors">
                    {step.head}
                  </h4>
                  <ReadMoreClamp text={step.desc} compact className="mt-2" />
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
            {featuredLiveCards.map((card, cardIdx) => (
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
                  ].map(([code, lbl], optIdx) => {
                    const active = livePickSel[cardIdx] === optIdx;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() =>
                          setLivePickSel((prev) => {
                            const next = [...prev];
                            next[cardIdx] = optIdx;
                            return next;
                          })
                        }
                        className={`rounded-lg border px-2.5 py-2 flex items-center justify-between text-[12px] transition-all duration-200 active:scale-95 ${
                          active
                            ? 'bg-gold-metallic border-gold text-obsidian shadow-md shadow-gold/20'
                            : 'bg-obsidian/80 border-hairline hover:border-gold/55'
                        }`}
                      >
                        <span className={active ? 'font-bold opacity-75' : 'text-dim font-semibold'}>
                          {code}
                        </span>
                        <span className={active ? 'font-bold' : 'text-goldLight font-semibold'}>
                          {lbl}
                        </span>
                      </button>
                    );
                  })}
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
            How can Users <span className="text-gold-metallic">Register on Ufa?</span>
          </h2>
          <ReadMoreClamp text={s4.intro} className="mt-4" />

          {/* EXACT 1-TO-1 APPROVED FIGMA 3-PART OBSIDIAN OTP CONSOLE BANNER (Logo Left | 6 Wide Interactive Slots Center | Register CTA Right) */}
          <div
            data-slide-x
            className="mt-8 rounded-2xl bg-obsidian border border-gold/45 p-6 sm:p-7 shadow-2xl shadow-black/50 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-7"
          >
            {/* Left: Official UFA Gold Logo + Title + Subtitle */}
            <div className="max-w-xs shrink-0">
              <img
                src="/images/ufa-logo.png"
                alt="Ufa official gold logo"
                className="h-7 w-auto object-contain"
              />
              <div className="mt-3 text-[18px] font-extrabold text-ink leading-snug">
                One Form. One Verified Account.
              </div>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">
                Username, password, phone OTP, and linked bank account or True Money Wallet verified in one step.
              </p>
            </div>

            {/* Center: SMS OTP Label + OTP CONFIRMED Pill + 6 Wide Interactive Amethyst Slots */}
            <div className="w-full xl:flex-1 max-w-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold">
                  SMS ONE-TIME PASSWORD VERIFICATION
                </span>
                <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-amethyst border border-gold/45 text-goldLight">
                  OTP CONFIRMED ✓
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2.5">
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const lit = otpPulseIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={triggerOtpCascade}
                      onMouseEnter={() => setOtpPulseIdx(idx)}
                      onMouseLeave={() => setOtpPulseIdx(-1)}
                      aria-label={`Masked OTP slot ${idx + 1}`}
                      className={`h-[52px] rounded-xl bg-amethyst/80 border flex items-center justify-center text-[20px] font-bold transition-all duration-200 ${
                        lit
                          ? 'border-gold text-goldLight -translate-y-0.5 scale-[1.04] shadow-[0_0_16px_rgba(229,186,90,0.45)]'
                          : 'border-hairlineHi text-ink hover:border-gold/70'
                      }`}
                    >
                      •
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Brushed Metallic Gold Register on Ufa -> CTA */}
            <a
              href="#register"
              onClick={triggerOtpCascade}
              className="foil-shimmer shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[14px] font-bold text-obsidian bg-gold-metallic hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-lg shadow-gold/25"
            >
              <span>Register on Ufa</span>
              <ArrowRight className="w-4 h-4" />
            </a>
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

          {/* H3: Which Languages does Ufa Support? - EXACT 1-TO-1 FIGMA INTERACTIVE FLUSH DONUT DASHBOARD */}
          <div id="languages">
            <SectionKicker icon={Languages} label="14 INTERFACE LANGUAGES + FILIPINO" />
          </div>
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
              <InteractiveDonut
                segments={LANG_DONUT_SEGS}
                totalValue="15"
                totalLabel="LANGUAGES"
                size={140}
                strokeW={16}
                activeIndex={activeLangSlice}
                onHoverIndex={setActiveLangSlice}
              />
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold">
                  <span>REGIONAL COVERAGE</span>
                  <span className="text-[9.5px] text-dim font-medium normal-case">
                    Hover slice
                  </span>
                </div>
                {LANG_DONUT_SEGS.map((seg, idx) => {
                  const isAct = activeLangSlice === idx;
                  return (
                    <button
                      key={seg.label}
                      type="button"
                      onMouseEnter={() => setActiveLangSlice(idx)}
                      onMouseLeave={() => setActiveLangSlice(null)}
                      onClick={() => setActiveLangSlice(isAct ? null : idx)}
                      className={`w-full flex items-center justify-between text-[13px] px-2 py-1 rounded-lg transition-all duration-200 ${
                        isAct ? 'bg-obsidian/85 text-goldLight' : 'hover:bg-obsidian/45'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 text-muted">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: seg.color }}
                        />
                        <span className={isAct ? 'text-ink font-semibold' : ''}>
                          {seg.label}
                        </span>
                      </span>
                      <span className="font-bold text-ink">{seg.val}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-4 justify-between">
              <div
                data-reveal-grid
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1"
              >
                {s4.langs.slice(0, 3).map((group, i) => {
                  const linked =
                    activeLangSlice !== null &&
                    LANG_DONUT_SEGS[activeLangSlice]?.cardIdx === i;
                  return (
                    <div
                      key={group.head}
                      className={`rounded-2xl p-5 flex flex-col transition-all duration-250 ${
                        linked
                          ? 'surface-card-gold -translate-y-0.5 shadow-lg shadow-gold/15'
                          : 'surface-card'
                      }`}
                    >
                      <span className="self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-obsidian border border-gold/45 text-gold">
                        {LANG_CARD_COUNTS[i]}
                      </span>
                      <h4 className="mt-2.5 text-[15.5px] font-bold text-ink">{group.head}</h4>
                      <ReadMoreClamp text={group.desc} compact className="mt-2" />
                    </div>
                  );
                })}
              </div>

              <div
                data-reveal-grid
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1"
              >
                {s4.langs.slice(3, 5).map((group, idx) => {
                  const cardIndex = idx + 3;
                  const linked =
                    activeLangSlice !== null &&
                    LANG_DONUT_SEGS[activeLangSlice]?.cardIdx === cardIndex;
                  return (
                    <div
                      key={group.head}
                      className={`rounded-2xl p-5 flex flex-col transition-all duration-250 ${
                        linked
                          ? 'surface-card-gold -translate-y-0.5 shadow-lg shadow-gold/15'
                          : 'surface-card'
                      }`}
                    >
                      <span className="self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] bg-obsidian border border-gold/45 text-gold">
                        {LANG_CARD_COUNTS[cardIndex]}
                      </span>
                      <h4 className="mt-2.5 text-[15.5px] font-bold text-ink">{group.head}</h4>
                      <ReadMoreClamp text={group.desc} compact className="mt-2" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
