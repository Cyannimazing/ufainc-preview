'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Trophy,
  Zap,
  Globe,
  Clock,
  ArrowRight,
  Menu,
  X,
  Crown,
  Sparkles,
  Radio,
  Check,
} from 'lucide-react';
import {
  ReadMoreClamp,
  SectionDivider,
  SectionKicker,
  MirageScrollTrack,
  KpiTooltipTile,
  DataTable,
} from './Primitives';

const NAV_ANCHORS = [
  { label: 'Overview', href: '#what-is-ufa' },
  { label: 'Access', href: '#access' },
  { label: 'Live Football', href: '#live-football' },
  { label: 'Register', href: '#register' },
  { label: 'Deposits', href: '#deposits' },
  { label: 'Bet Boost', href: '#bet-boost' },
  { label: 'Sports', href: '#sports' },
  { label: 'Casino', href: '#casino' },
  { label: 'Mobile', href: '#mobile-betting' },
];

const JUMP_TABS = [
  { label: 'What is Ufa', href: '#what-is-ufa' },
  { label: 'Access & App', href: '#access' },
  { label: 'Live Football', href: '#live-football' },
  { label: 'Registration', href: '#register' },
  { label: 'Deposits', href: '#deposits' },
  { label: 'Bet Boost', href: '#bet-boost' },
  { label: 'News & Results', href: '#news' },
  { label: 'Events & Bonuses', href: '#events' },
  { label: 'Sports & Leagues', href: '#sports' },
  { label: 'Casino Games', href: '#casino' },
  { label: 'Mobile Betting', href: '#mobile-betting' },
  { label: 'Account & Support', href: '#account' },
];

const LANGUAGES_LIST = [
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

const MARQUEE_ITEMS = [
  '1,500+ WEEKLY FOOTBALL MATCHES',
  'BET BOOST +11.00 BAHT EXAMPLE',
  '15 GLOBAL SPORTS',
  'LIVE DEALER CASINO & 1฿ SLOTS',
  '1-5 MIN · 0 BAHT FEE',
  '14 INTERFACE LANGUAGES',
  '18+ VERIFIED ACCESS',
];

export default function HeroAndOverview({ data }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [activeJump, setActiveJump] = useState('#what-is-ufa');
  const langRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const kpiIcons = [Trophy, Zap, Globe, Clock];
  const kpiAccents = ['gold', 'coral', 'gold', 'gold'];
  const kpiCountConfig = [
    { countTo: 1500, countSuffix: '+', countComma: true },
    { countTo: 15, countSuffix: '', countComma: false },
    { countTo: 14, countSuffix: '', countComma: false },
    { countTo: null, countSuffix: '', countComma: false },
  ];
  const { brand, s1 } = data;

  return (
    <>
      {/* TIER 0: OBSIDIAN STICKY HEADER */}
      <header className="sticky top-0 z-50 bg-obsidian/95 backdrop-blur-md border-b border-hairline">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 h-[74px] flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center shrink-0 focus:outline-none">
            <img
              src="/images/ufa-logo.png"
              alt="Ufa official gold logo"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {NAV_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-muted hover:text-gold transition-colors duration-200 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider text-coral bg-coral/10 border border-coral/35">
              18+
            </span>

            {/* Custom Smooth IN & OUT Animated 14-Language Popover */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-semibold text-ink bg-amethyst border border-hairline hover:border-gold/55 transition-all duration-200"
                aria-expanded={langMenuOpen}
                aria-label="Select interface language"
              >
                <Globe className="w-3.5 h-3.5 text-gold" />
                <span>{selectedLang} · 14</span>
              </button>

              <div
                className={`absolute right-0 mt-2 w-52 max-h-72 overflow-y-auto rounded-xl bg-obsidian/95 backdrop-blur-md border border-gold/35 shadow-2xl shadow-black/75 p-1.5 z-50 origin-top-right transition-all duration-200 ease-out ${
                  langMenuOpen
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-1.5 pointer-events-none'
                }`}
              >
                <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold border-b border-hairline mb-1">
                  14 Languages + Filipino
                </div>
                {LANGUAGES_LIST.map((lang) => {
                  const code = lang.split(' ')[0];
                  const active = selectedLang === code;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setSelectedLang(code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[12.5px] transition-colors ${
                        active
                          ? 'bg-gold/15 text-gold font-semibold'
                          : 'text-muted hover:bg-amethyst hover:text-ink'
                      }`}
                    >
                      <span>{lang}</span>
                      {active ? <Check className="w-3.5 h-3.5 text-gold" /> : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href="#register"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-[13px] font-semibold text-ink bg-amethyst border border-hairlineHi hover:border-gold/60 transition-all duration-200"
            >
              Log In
            </a>

            <a
              href="#register"
              className="inline-flex items-center px-4 sm:px-5 py-2 rounded-full text-[13px] font-bold text-obsidian bg-gold-metallic hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-gold/20"
            >
              Register
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-amethyst border border-hairline text-ink hover:border-gold/60 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Smooth CSS-Grid Animated Mobile Navigation Drawer */}
        <div
          className={`xl:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden border-t border-hairline/70 bg-obsidian">
            <div className="px-5 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ANCHORS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl bg-amethyst/70 border border-hairline text-[13.5px] font-medium text-muted hover:text-gold hover:border-gold/50 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* FULL-BLEED TWILIGHT STADIUM HERO */}
      <section id="top" className="relative overflow-hidden bg-plum border-b border-hairline">
        <div data-hero-bg className="absolute inset-0 pointer-events-none">
          <img
            src="/images/hero-stadium.jpg"
            alt="Ufa twilight football stadium arena"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(16,11,28,0.97) 0%, rgba(16,11,28,0.88) 48%, rgba(16,11,28,0.62) 78%, rgba(16,11,28,0.92) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,6,20,0.45) 0%, rgba(16,11,28,0.1) 40%, rgba(16,11,28,0.98) 100%)',
            }}
          />
        </div>

        <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Editorial Left */}
            <div data-hero-copy className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amethyst/80 border border-gold/30 text-[11px] font-semibold uppercase tracking-[0.14em] text-goldLight mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-coral animate-live-dot" />
                <span>UFAINC. OFFICIAL PLATFORM · EST. 2009 · 18+ · DEC 2026</span>
              </div>

              <h1 className="text-[32px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink">
                Ufa: Sports Betting, Live Football,{' '}
                <span className="text-gold-metallic">Casino Games, Platform Features</span>
              </h1>

              <div className="mt-5">
                <ReadMoreClamp text={`${brand.heroLead1} ${brand.heroLead2}`} justified={true} />
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#live-football"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-bold text-obsidian bg-gold-metallic hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-gold/25"
                >
                  <span>Explore Live Football</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-semibold text-ink bg-amethyst/85 border border-hairlineHi hover:border-gold/60 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Register on Ufa</span>
                </a>
              </div>

              {/* 4 KPI Tooltip Tiles with GSAP Count-Up + Inline ⓘ */}
              <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-5">
                {brand.heroKpis.map((kpi, idx) => (
                  <KpiTooltipTile
                    key={kpi.label}
                    icon={kpiIcons[idx]}
                    accent={kpiAccents[idx]}
                    val={kpi.val}
                    countTo={kpiCountConfig[idx].countTo}
                    countSuffix={kpiCountConfig[idx].countSuffix}
                    countComma={kpiCountConfig[idx].countComma}
                    label={kpi.label}
                    sub={kpi.sub}
                    tip={kpi.tip}
                  />
                ))}
              </div>
            </div>

            {/* Hero Right Bento Deck */}
            <div data-hero-bento className="lg:col-span-5 flex flex-col gap-4">
              <div className="surface-card rounded-2xl p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-hairline">
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                    <Radio className="w-3.5 h-3.5" />
                    <span>NEXT LIVE FIXTURES · GMT</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-amethystHi text-goldLight border border-hairlineHi">
                    8 SCHEDULED
                  </span>
                </div>
                <div className="divide-y divide-hairline/70 mt-1">
                  {brand.liveTicker.map((row) => (
                    <a
                      key={row.match}
                      href="#live-football"
                      className="py-3 flex items-center justify-between gap-3 group"
                    >
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.1em] text-dim">
                          {row.league} · {row.time}
                        </div>
                        <div className="text-[14px] font-semibold text-ink group-hover:text-gold transition-colors">
                          {row.match}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-[13.5px] font-bold text-gold">{row.score}</div>
                        <div className="text-[10.5px] text-dim">Not started</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="#bet-boost"
                  className="surface-card-gold rounded-2xl p-4 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-gold">
                      BET BOOST · 3 PICKS
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-coral/15 text-coral border border-coral/35">
                      +11.00฿
                    </span>
                  </div>
                  <div className="mt-2.5 text-[24px] font-extrabold text-ink leading-tight">
                    75.60 baht
                  </div>
                  <p className="mt-1 text-[12px] text-muted leading-snug">
                    10 baht stake × 7.56 boosted odds (vs. 64.60 baht standard).
                  </p>
                </a>

                <a
                  href="#deposits"
                  className="surface-card rounded-2xl p-4 hover:-translate-y-0.5"
                >
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-gold">
                    VERIFIED PAYOUT RAIL
                  </div>
                  <div className="mt-2.5 text-[24px] font-extrabold text-ink leading-tight">
                    1-5 min · 0฿
                  </div>
                  <p className="mt-1 text-[12px] text-muted leading-snug">
                    Bank Account Transfer &amp; True Money Wallet · 100 to 200,000 baht.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {['100฿ MIN', '0 FEE', '18+ OTP'].map((badge) => (
                      <span
                        key={badge}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-obsidian/80 border border-hairline text-goldLight"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-BLEED KINETIC MARQUEE RIBBON (ZERO STARS / ZERO DIAMONDS - CLEAN HAIRLINE BARS!) */}
      <div className="bg-obsidian border-b border-hairline py-3 overflow-hidden">
        <div className="animate-marquee flex items-center text-[11.5px] font-semibold uppercase tracking-[0.16em] text-goldLight/90">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 pr-7 shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <React.Fragment key={item}>
                  <span>{item}</span>
                  <span className="w-px h-3 bg-gold/35 inline-block" aria-hidden="true" />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION JUMP-TAB RAIL (INTERACTIVE DRAG + WHEEL + DYNAMIC MIRAGE FADE) */}
      <div className="bg-plum border-b border-hairline">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-4">
          <MirageScrollTrack fadeFrom="#100B1C">
            {JUMP_TABS.map((tab) => {
              const active = activeJump === tab.href;
              return (
                <a
                  key={tab.href}
                  href={tab.href}
                  onClick={() => setActiveJump(tab.href)}
                  className={`shrink-0 px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-gold-metallic text-obsidian shadow-md shadow-gold/20'
                      : 'bg-amethyst/70 text-muted border border-hairline hover:border-gold/50 hover:text-ink'
                  }`}
                >
                  {tab.label}
                </a>
              );
            })}
          </MirageScrollTrack>
        </div>
      </div>

      {/* SECTION 01: WHAT IS UFA? */}
      <section id="what-is-ufa" className="bg-plum py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <SectionKicker icon={Sparkles} label="PLATFORM OVERVIEW · EST. 2009" />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            {s1.h2}
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.75] text-muted prose-justified">
            {s1.body}
          </p>

          {/* Swiss Monolith Architectural Stats Row with GSAP Count-Up */}
          <div
            data-reveal-grid
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                kicker: 'ESTABLISHED',
                val: '2009',
                countTo: 2009,
                suffix: '',
                comma: false,
                title: 'Platform Heritage',
                desc: 'Stated launch year serving Asian betting markets under one account.',
              },
              {
                kicker: 'WEEKLY VOLUME',
                val: '1,500+',
                countTo: 1500,
                suffix: '+',
                comma: true,
                title: 'Weekly Football Matches',
                desc: 'Widest sportsbook coverage with pre-match and live odds across 15 sports.',
              },
              {
                kicker: 'LOCALIZATION',
                val: '14',
                countTo: 14,
                suffix: '',
                comma: false,
                title: 'Interface Languages',
                desc: 'Thai, English, Asian, and European menus plus Filipino in the header.',
              },
              {
                kicker: 'CASINO LOBBY',
                val: '7',
                countTo: 7,
                suffix: '',
                comma: false,
                title: 'Gaming Verticals',
                desc: 'Slots, live casino, table games, video poker, lottery, fish shooting, and keno.',
              },
            ].map((st) => (
              <div key={st.kicker} className="pt-4 border-t border-gold/40">
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold">
                  {st.kicker}
                </div>
                <div
                  data-count-to={st.countTo}
                  data-count-suffix={st.suffix}
                  data-count-comma={st.comma ? 'true' : 'false'}
                  className="mt-1 text-[38px] sm:text-[46px] font-extrabold leading-none tracking-tight text-ink"
                >
                  {st.val}
                </div>
                <div className="mt-2.5 text-[14.5px] font-bold text-ink">{st.title}</div>
                <p className="mt-1 text-[13px] leading-[1.6] text-muted">{st.desc}</p>
              </div>
            ))}
          </div>

          <SectionDivider className="my-14" />

          <div>
            <h3
              data-mask-heading
              className="text-[22px] sm:text-[26px] font-bold tracking-tight text-ink"
            >
              {s1.h3Services}
            </h3>
            <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.7] text-muted prose-justified">
              {s1.servicesIntro}
            </p>
            <DataTable
              headers={s1.servicesHeaders}
              rows={s1.servicesRows}
              caption={s1.h3Services}
              className="mt-6"
            />
          </div>
        </div>
      </section>

      {/* FULL-BLEED VIP SKYBOX STAGE */}
      <section className="relative overflow-hidden bg-aubergine border-y border-hairline py-16 sm:py-20">
        <div data-parallax-bg className="absolute inset-0 pointer-events-none">
          <img
            src="/images/vip-skybox.jpg"
            alt="Ufa VIP account private lounge backdrop"
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(22,15,41,0.96) 0%, rgba(22,15,41,0.84) 55%, rgba(16,11,28,0.95) 100%)',
            }}
          />
        </div>

        <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div data-slide-x="left" className="lg:col-span-5">
              <SectionKicker icon={Crown} label="VIP ACCOUNT CONDITIONS" />
              <h3 className="mt-3 text-[24px] sm:text-[30px] font-extrabold tracking-tight text-ink">
                {s1.h3Vip}
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-muted prose-justified">
                {s1.vipIntro}
              </p>

              <div className="mt-7 rounded-2xl p-6 border border-gold/45 bg-gradient-to-br from-[#291C4A] via-[#1B1134] to-[#0E091A] shadow-2xl shadow-black/50 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <img
                    src="/images/ufa-logo.png"
                    alt="Ufa VIP emblem"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="px-3 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-[0.14em] bg-gold-metallic text-obsidian">
                    INVITATION TIER
                  </span>
                </div>
                <div className="mt-5 text-[20px] font-bold text-ink">UFA VIP Member</div>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">
                  Direct invitation privileges for verified 18+ members with a personal account manager and priority withdrawals.
                </p>
                <div className="mt-5 pt-4 border-t border-gold/25 grid grid-cols-3 gap-3 text-[11.5px]">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-dim">
                      ACCOUNT MANAGER
                    </div>
                    <div className="mt-0.5 font-semibold text-goldLight">Personal VIP Desk</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-dim">
                      BET BOOST MAX
                    </div>
                    <div className="mt-0.5 font-semibold text-goldLight">20,000 baht</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.12em] text-dim">
                      WITHDRAWALS
                    </div>
                    <div className="mt-0.5 font-semibold text-coral">Priority Queue</div>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-reveal-grid
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7"
            >
              {s1.vipItems.map((item) => (
                <div key={item.head} className="pt-4 border-t border-gold/40">
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-gold shrink-0" />
                    <h4 className="text-[15.5px] font-bold text-ink">{item.head}</h4>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.65] text-muted prose-justified">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
