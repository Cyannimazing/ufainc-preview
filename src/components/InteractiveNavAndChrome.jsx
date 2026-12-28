'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Globe,
  Menu,
  X,
  Check,
  Search,
  ArrowUp,
  CornerDownLeft,
  Sparkles,
} from 'lucide-react';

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

const QUICK_JUMP_INDEX = [
  { title: 'What is Ufa?', section: 'Overview', href: '#what-is-ufa' },
  { title: 'Which Betting Services are Available on Ufa?', section: 'Overview', href: '#what-is-ufa' },
  { title: 'What are the Ufa VIP Account Conditions?', section: 'VIP', href: '#vip-conditions' },
  { title: 'How can Users Access Ufa?', section: 'Access', href: '#access' },
  { title: 'What is the Official Ufa Website Address?', section: 'Access', href: '#official-address' },
  { title: 'How does the Ufa Mobile App Work?', section: 'Mobile App', href: '#app-showcase' },
  { title: 'How can users Download the Ufa Mobile App?', section: 'Mobile App', href: '#app-steps' },
  { title: 'Is the Ufa Mobile App Safe to use?', section: 'Mobile App', href: '#app-showcase' },
  { title: 'Which Football Matches are Available Live on Ufa?', section: 'Live Football', href: '#live-football' },
  { title: 'Which Football Leagues are Featured in Live Betting?', section: 'Live Football', href: '#live-football' },
  { title: 'How can users Follow Live Football Scores?', section: 'Live Football', href: '#live-football' },
  { title: 'How can Users Register on Ufa?', section: 'Registration', href: '#register' },
  { title: 'Which Requirements Apply to Ufa Registration?', section: 'Registration', href: '#register' },
  { title: 'Which Languages does Ufa Support?', section: 'Languages', href: '#languages' },
  { title: 'Which Deposit Methods are Available on Ufa?', section: 'Payments', href: '#deposits' },
  { title: 'How do Ufa Withdrawals Work?', section: 'Payments', href: '#deposits' },
  { title: 'Which Payment Conditions Should users Know?', section: 'Payments', href: '#deposits' },
  { title: 'What is Ufa Football Bet Boost?', section: 'Bet Boost', href: '#bet-boost' },
  { title: 'Which Matches are Eligible for Bet Boost?', section: 'Bet Boost', href: '#bet-boost' },
  { title: 'How are Bet Boost Payouts Calculated?', section: 'Bet Boost', href: '#bet-boost' },
  { title: 'What Football News is Available on Ufa?', section: 'News', href: '#news' },
  { title: 'Which Football Matches Have Finished?', section: 'News', href: '#news' },
  { title: 'Which Football Events are Coming Up on Ufa?', section: 'Events', href: '#events' },
  { title: 'Which Bonuses are Available on Ufa?', section: 'Bonuses', href: '#bonuses' },
  { title: 'What Conditions Apply to Ufa Bonuses?', section: 'Bonuses', href: '#bonuses' },
  { title: 'Which Sports can Users Bet on Through Ufa?', section: 'Sports', href: '#sports' },
  { title: 'Which Football Leagues are Available on Ufa?', section: 'Sports', href: '#sports' },
  { title: 'Which Football Tournaments can Users Follow?', section: 'Sports', href: '#sports' },
  { title: 'Which Betting Markets are Available for Different Sports?', section: 'Sports', href: '#sports' },
  { title: 'Which Casino Games are Available on Ufa?', section: 'Casino', href: '#casino' },
  { title: 'What Slot Games can Users Play on Ufa?', section: 'Casino', href: '#slots-lobby' },
  { title: 'Which Live Casino Games are Available?', section: 'Casino', href: '#casino' },
  { title: 'Which Table Games are Available on Ufa?', section: 'Casino', href: '#casino' },
  { title: 'How can Users Place Bets Through Ufa Mobile Services?', section: 'Mobile', href: '#mobile-betting' },
  { title: 'Can Users Place Sports Bets Through Ufa Mobile?', section: 'Mobile', href: '#mobile-betting' },
  { title: 'How can Users Manage Their Ufa Accounts?', section: 'Account', href: '#account' },
  { title: 'How can Users Check Their Betting History?', section: 'Account', href: '#account' },
  { title: 'How does Ufa Protect User Transactions?', section: 'Security', href: '#account' },
  { title: 'What Responsible Gambling Resources Are Available?', section: 'Safety', href: '#responsible-play' },
  { title: 'How can Users Contact Ufa Customer Support?', section: 'Support', href: '#customer-support' },
];

export default function InteractiveNavAndChrome({ activeSection, onActiveChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');
  const langRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll progress hairline + floating morphing header + live Scroll-Spy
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
      setScrolled(y > 36);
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

  // Keyboard shortcuts (Ctrl+K / Cmd+K / Escape) & click-outside
  useEffect(() => {
    const onDoc = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangMenuOpen(false);
    };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
        setCmdOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (cmdOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [cmdOpen]);

  const filteredTopics = QUICK_JUMP_INDEX.filter(
    (it) =>
      it.title.toLowerCase().includes(query.toLowerCase()) ||
      it.section.toLowerCase().includes(query.toLowerCase())
  );

  const activeNavMatch =
    NAV_ANCHORS.find((a) => a.id === activeSection)?.id ||
    (activeSection === 'news' || activeSection === 'events'
      ? 'bet-boost'
      : activeSection === 'account'
      ? 'mobile-betting'
      : 'what-is-ufa');

  const activeLabel =
    NAV_ANCHORS.find((a) => a.id === activeSection)?.label ||
    (activeSection === 'news'
      ? 'News & Results'
      : activeSection === 'events'
      ? 'Events & Bonuses'
      : activeSection === 'account'
      ? 'Account & Support'
      : 'Overview');

  // Circular scroll-progress ring math for floating back-to-top button
  const ringR = 16;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC - (progress / 100) * ringC;

  return (
    <>
      {/* MORPHING FLOATING GLASS COMMAND NAVBAR */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
          scrolled ? 'pt-2.5 px-4 sm:px-6' : 'pt-0 px-0'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ease-out relative ${
            scrolled
              ? 'max-w-editorial rounded-2xl bg-obsidian/90 backdrop-blur-xl border border-gold/30 shadow-[0_18px_48px_-14px_rgba(4,2,12,0.85)]'
              : 'w-full bg-obsidian/95 backdrop-blur-md border-b border-hairline'
          }`}
        >
          <div
            className={`mx-auto h-[68px] sm:h-[72px] flex items-center justify-between gap-3 ${
              scrolled ? 'w-full px-5 sm:px-7' : 'max-w-editorial px-5 sm:px-8 lg:px-10'
            }`}
          >
            {/* Direct Transparent Official Gold UFA Logo */}
            <a href="#top" className="flex items-center shrink-0 focus:outline-none group">
              <img
                src="/images/ufa-logo.png"
                alt="Ufa official gold logo"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            {/* Live Scroll-Spy Pill Navigation Rail */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-0.5 bg-amethyst/45 border border-hairline/80 rounded-full p-1 shrink-0"
            >
              {NAV_ANCHORS.map((item) => {
                const isActive = activeNavMatch === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`px-2.5 2xl:px-3.5 py-1.5 rounded-full text-[12.5px] 2xl:text-[13px] font-semibold transition-all duration-250 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-gold-metallic text-obsidian shadow-md shadow-gold/25'
                        : 'text-muted hover:text-goldLight hover:bg-amethystHi/60'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Creative Command Controls (100% single-line, zero wrapping!) */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Quick-Jump Search Trigger (Ctrl+K) */}
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Quick jump to any section"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[12px] font-medium text-muted bg-amethyst/80 border border-hairline hover:border-gold/55 hover:text-ink transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5 text-gold shrink-0" />
                <kbd className="hidden 2xl:inline-flex items-center px-1.5 py-0.5 rounded bg-obsidian border border-hairlineHi text-[9.5px] font-bold text-dim">
                  ⌘K
                </kbd>
              </button>

              <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[10.5px] font-bold tracking-wider text-coral bg-coral/10 border border-coral/35 whitespace-nowrap shrink-0">
                18+
              </span>

              {/* Custom Animated 14-Language Dropdown Popover */}
              <div ref={langRef} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold text-ink bg-amethyst border border-hairline hover:border-gold/55 transition-all duration-200 whitespace-nowrap shrink-0"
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
                className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold text-ink bg-amethyst border border-hairlineHi hover:border-gold/60 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                Log In
              </a>

              <a
                href="#register"
                className="inline-flex items-center px-4 py-1.5 sm:py-2 rounded-full text-[12.5px] sm:text-[13px] font-bold text-obsidian bg-gold-metallic hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-gold/25 whitespace-nowrap shrink-0"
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

          {/* Live Scroll-Reading Progress Hairline along Bottom of Nav */}
          <div
            className={`h-[2px] w-full bg-hairline/40 overflow-hidden ${
              scrolled ? 'rounded-b-2xl' : ''
            }`}
          >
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
            <div className="overflow-hidden border-t border-hairline/70 bg-obsidian rounded-b-2xl">
              <div className="px-4 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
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
        </div>
      </header>

      {/* QUICK-JUMP COMMAND PALETTE MODAL (SMOOTH IN & OUT TRANSITION) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick section jump"
        className={`fixed inset-0 z-[60] flex items-start justify-center pt-[12vh] px-4 transition-all duration-200 ease-out ${
          cmdOpen
            ? 'opacity-100 pointer-events-auto bg-obsidian/75 backdrop-blur-sm'
            : 'opacity-0 pointer-events-none bg-transparent'
        }`}
        onClick={() => setCmdOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-xl rounded-2xl bg-plum border border-gold/45 shadow-[0_32px_80px_-12px_rgba(0,0,0,0.9)] overflow-hidden transition-all duration-250 ease-out ${
            cmdOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 -translate-y-4 opacity-0'
          }`}
        >
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hairline bg-obsidian/60">
            <Search className="w-4 h-4 text-gold shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to any Ufa guide topic (Bet Boost, VIP, APK, Casino, Support)..."
              className="w-full bg-transparent text-[14px] text-ink placeholder:text-dim focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setCmdOpen(false)}
              className="px-2 py-0.5 rounded bg-amethyst border border-hairline text-[10.5px] font-semibold text-dim hover:text-ink"
            >
              ESC
            </button>
          </div>

          <div className="max-h-[55vh] overflow-y-auto divide-y divide-hairline/50 p-2">
            {filteredTopics.length > 0 ? (
              filteredTopics.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={() => setCmdOpen(false)}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-amethyst transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-gold/70 group-hover:text-gold shrink-0" />
                    <span className="text-[13.5px] text-muted group-hover:text-ink truncate">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-obsidian border border-hairlineHi text-gold">
                      {item.section}
                    </span>
                    <CornerDownLeft className="w-3.5 h-3.5 text-dim opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))
            ) : (
              <div className="py-10 text-center text-[13.5px] text-dim">
                No matching guide section found for &quot;{query}&quot;.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FLOATING SECTION INDICATOR + CIRCULAR SCROLL PROGRESS BACK-TO-TOP DOCK */}
      <div
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 transition-all duration-300 ease-out ${
          scrolled
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => setCmdOpen(true)}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-obsidian/90 backdrop-blur-xl border border-gold/35 shadow-xl shadow-black/60 text-[12px] font-semibold text-goldLight hover:border-gold transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-coral animate-live-dot" />
          <span>{activeLabel}</span>
          <span className="text-dim">· {Math.round(progress)}%</span>
        </button>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="relative w-11 h-11 rounded-full bg-obsidian/92 backdrop-blur-xl border border-hairlineHi shadow-xl shadow-black/60 flex items-center justify-center text-gold hover:text-goldLight hover:-translate-y-0.5 transition-all duration-200"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            className="absolute inset-0 m-auto -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="20"
              cy="20"
              r={ringR}
              fill="none"
              stroke="#2E214D"
              strokeWidth="2.2"
            />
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
      </div>
    </>
  );
}
