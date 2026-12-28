'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Globe, Menu, X, Check, ArrowUp } from 'lucide-react';

export const NAV_ANCHORS = [
  { id: 'what-is-ufa', label: 'Overview', href: '#what-is-ufa' },
  { id: 'access', label: 'Access', href: '#access' },
  { id: 'live-football', label: 'Live Football', href: '#live-football' },
  { id: 'register', label: 'Register', href: '#register' },
  { id: 'deposits', label: 'Deposits', href: '#deposits' },
  { id: 'bet-boost', label: 'Bet Boost', href: '#bet-boost' },
  { id: 'sports', label: 'Sports', href: '#sports' },
  { id: 'casino', label: 'Casino', href: '#casino' },
  { id: 'mobile-betting', label: 'Mobile', href: '#mobile-betting' },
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

export default function InteractiveNavAndChrome({ activeSection, onActiveChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const langRef = useRef(null);

  useEffect(() => {
    const sectionIds = [
      'what-is-ufa',
      'access',
      'live-football',
      'register',
      'deposits',
      'bet-boost',
      'news',
      'events',
      'sports',
      'casino',
      'mobile-betting',
      'account',
    ];

    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 40);
      const docH =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);

      let current = 'what-is-ufa';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      if (onActiveChange) onActiveChange(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onActiveChange]);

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

  const activeNavMatch =
    NAV_ANCHORS.find((a) => a.id === activeSection)?.id ||
    (activeSection === 'news' || activeSection === 'events'
      ? 'bet-boost'
      : activeSection === 'account'
      ? 'mobile-betting'
      : 'what-is-ufa');

  const ringR = 16;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC - (progress / 100) * ringC;

  return (
    <>
      {/* EXACT 1-TO-1 APPROVED FIGMA FULL-WIDTH STICKY OBSIDIAN NAVBAR (73px) */}
      <header
        className={`sticky top-0 z-50 w-full bg-obsidian/95 backdrop-blur-xl border-b transition-shadow duration-300 ${
          scrolled
            ? 'border-gold/25 shadow-[0_14px_38px_-14px_rgba(4,2,12,0.85)]'
            : 'border-hairline'
        }`}
      >
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-10 h-[73px] flex items-center justify-between gap-4">
          {/* Direct Transparent Official Gold UFA Logo (Zero Box Wrapper) */}
          <a href="#top" className="flex items-center shrink-0 focus:outline-none group">
            <img
              src="/images/ufa-logo.png"
              alt="Ufa official gold logo"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Clean 9-Link Centered Nav Rail with Animated Gold Active Underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 shrink-0"
          >
            {NAV_ANCHORS.map((item) => {
              const isActive = activeNavMatch === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-gold font-semibold' : 'text-muted hover:text-goldLight'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gold-metallic transition-all duration-300 origin-center ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Exact Approved Figma Right Controls (100% single-line, zero wrapping) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider text-coral bg-coral/10 border border-coral/35 whitespace-nowrap shrink-0">
              18+
            </span>

            {/* Custom Animated 14-Language Dropdown Popover */}
            <div ref={langRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold text-ink bg-amethyst border border-hairline hover:border-gold/55 transition-all duration-200 whitespace-nowrap shrink-0"
                aria-expanded={langMenuOpen}
                aria-label="Select interface language"
              >
                <Globe className="w-3.5 h-3.5 text-gold shrink-0" />
                <span>{selectedLang} · 14</span>
              </button>

              <div
                className={`absolute right-0 mt-2.5 w-52 max-h-72 overflow-y-auto rounded-xl bg-obsidian/95 backdrop-blur-xl border border-gold/40 shadow-2xl shadow-black/80 p-1.5 z-50 origin-top-right transition-all duration-200 ease-out ${
                  langMenuOpen
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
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
              className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-semibold text-ink bg-amethyst border border-hairlineHi hover:border-gold/60 transition-all duration-200 whitespace-nowrap shrink-0"
            >
              Log In
            </a>

            <a
              href="#register"
              className="inline-flex items-center px-5 py-2 rounded-full text-[13px] font-bold text-obsidian bg-gold-metallic hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-gold/25 whitespace-nowrap shrink-0"
            >
              Register
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-amethyst border border-hairline text-ink hover:border-gold/60 transition-colors shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Live 2px Reading Progress Hairline along Bottom of Sticky Navbar */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-coral via-gold to-goldLight transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Smooth CSS-Grid Animated Mobile Navigation Drawer */}
        <div
          className={`xl:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden border-t border-hairline/70 bg-obsidian">
            <div className="px-5 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ANCHORS.map((item) => {
                const isActive = activeNavMatch === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl border text-[13px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-gold-metallic text-obsidian border-gold'
                        : 'bg-amethyst/70 border-hairline text-muted hover:text-gold hover:border-gold/50'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* SUBTLE CIRCULAR SCROLL-PROGRESS BACK-TO-TOP BUTTON (SMOOTH IN & OUT) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        className={`fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-obsidian/92 backdrop-blur-xl border border-hairlineHi shadow-xl shadow-black/60 flex items-center justify-center text-gold hover:text-goldLight hover:-translate-y-0.5 transition-all duration-300 ease-out ${
          scrolled
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          className="absolute inset-0 m-auto -rotate-90"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r={ringR} fill="none" stroke="#2E214D" strokeWidth="2.2" />
          <circle
            cx="20"
            cy="20"
            r={ringR}
            fill="none"
            stroke="#E5BA5A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray={ringC}
            strokeDashoffset={ringOffset}
          />
        </svg>
        <ArrowUp className="w-4 h-4 relative z-10" />
      </button>
    </>
  );
}
