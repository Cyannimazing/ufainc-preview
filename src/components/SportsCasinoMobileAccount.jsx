'use client';

import React, { useState } from 'react';
import {
  Trophy,
  Sparkles,
  Smartphone,
  ShieldCheck,
  MessageSquare,
  Phone,
  Clock,
  MapPin,
  ChevronDown,
  Lock,
  Dice5,
  HeartHandshake,
  Wallet,
  AlertTriangle,
  Mail,
  Crown,
  FileText,
  Zap,
  Globe,
  ArrowRight,
} from 'lucide-react';
import {
  ReadMoreClamp,
  SectionDivider,
  SectionKicker,
  DataTable,
  PaginatedTable,
  TextWithAnchor,
} from './Primitives';
import { InteractiveDonut, CopyPillButton, SpotlightCard, Tilt3D } from './InteractiveCharts';

const SLOT_TITLES = [
  {
    name: 'Mega Moolah',
    tag: 'PROGRESSIVE JACKPOT',
    tagTone: 'text-gold',
    border: 'border-gold/45',
    desc: 'Named progressive jackpot title · 1 baht min',
  },
  {
    name: 'Sweet Bonanza',
    tag: 'BONUS ROUNDS',
    tagTone: 'text-coral',
    border: 'border-coral/40',
    desc: 'Paylines, bonus rounds & free spins · 1 baht min',
  },
  {
    name: 'Gates of Olympus',
    tag: 'FREE SPINS',
    tagTone: 'text-goldLight',
    border: 'border-hairlineHi',
    desc: 'Reel-based paylines & bonus rounds · 1 baht min',
  },
  {
    name: 'Book of Dead',
    tag: 'PAY TABLE',
    tagTone: 'text-gold',
    border: 'border-hairlineHi',
    desc: 'Paylines & payout info shown on game screen',
  },
];

const LEAGUE_REGION_SEGS = [
  {
    label: 'EUROPE',
    shortLabel: 'EUROPE',
    cnt: '5 Leagues',
    list: 'EPL, Bundesliga, Serie A, La Liga, Ligue 1',
    val: 5,
    pct: '50%',
    color: '#E5BA5A',
  },
  {
    label: 'ASIA',
    shortLabel: 'ASIA',
    cnt: '4 Leagues',
    list: 'Chinese Super League, Thai League 1, J League, K League',
    val: 4,
    pct: '40%',
    color: '#FF4B6E',
  },
  {
    label: 'NORTH AMERICA',
    shortLabel: 'N. AMERICA',
    cnt: '1 League',
    list: 'MLS (United States and Canada)',
    val: 1,
    pct: '10%',
    color: '#F6DC8C',
  },
];

const SAFEGUARD_RING_SEGS = [
  { label: 'Age Limit', shortLabel: '18+ GATE', centerVal: '18+', val: 1, color: '#FF4B6E' },
  { label: 'Spending Limits', shortLabel: 'BUDGET', centerVal: '02', val: 1, color: '#E5BA5A' },
  { label: 'Breaks', shortLabel: 'BREAKS', centerVal: '03', val: 1, color: '#F6DC8C' },
  { label: 'Warning Signs', shortLabel: 'SIGNALS', centerVal: '04', val: 1, color: '#FF4B6E' },
  { label: 'Support Resources', shortLabel: 'HELPLINES', centerVal: '05', val: 1, color: '#E5BA5A' },
];

export default function SportsCasinoMobileAccount({ data }) {
  const { s9, s10, s11, s12 } = data;
  const [openFaq, setOpenFaq] = useState(0);
  const [activeLeagueReg, setActiveLeagueReg] = useState(null);
  const [activeSafeguard, setActiveSafeguard] = useState(null);
  const [betTypeSel, setBetTypeSel] = useState([0, 0, 1, 2]);
  const [activeMobStep, setActiveMobStep] = useState(0);

  const allSportsRows = [...s9.sportsRowsP1, ...s9.sportsRowsP2];
  const allLeaguesRows = [...s9.leaguesRowsP1, ...s9.leaguesRowsP2];
  const allMarketsRows = [...s9.marketsRowsP1, ...s9.marketsRowsP2];

  const mobileFaqs = [
    { q: s11.h4Sports, a: s11.h4SportsAns },
    { q: s11.h4Football, a: s11.h4FootballAns },
  ];

  const betTypeSpecs = [
    { badge: '1 · X · 2', pills: ['1 Hull', 'X Draw', '2 Leeds'], act: 0, coral: false },
    { badge: '-1.5 / +1.5', pills: ['Man City -1.5', 'Margin Goal'], act: 0, coral: true },
    { badge: 'O/U 2.5', pills: ['Under 2.5', 'Over 2.5 (3+)'], act: 1, coral: false },
    { badge: '1-12 PICKS', pills: ['2.10', '× 1.80', '× 2.00'], act: 2, coral: false },
  ];

  const mobileCatSpecs = [
    { Icon: Trophy, pill: '1,500+ / WK', coral: false },
    { Icon: Zap, pill: '14 SPORTS', coral: true },
    { Icon: Crown, pill: 'LIVE DEALERS', coral: true },
    { Icon: Dice5, pill: '1฿ MIN SPIN', coral: false },
    { Icon: Globe, pill: '4 GAME TYPES', coral: false },
    { Icon: Smartphone, pill: 'SHARED WALLET', coral: false },
  ];

  const respSpecs = [
    { Icon: ShieldCheck, tag: '18+ GATE', coral: true },
    { Icon: Wallet, tag: 'BUDGET CAP', coral: false },
    { Icon: Clock, tag: 'BREAKS', coral: false },
    { Icon: AlertTriangle, tag: 'SIGNALS', coral: true },
    { Icon: HeartHandshake, tag: 'HELPLINES', coral: false },
  ];

  const supSpecs = [
    { Icon: FileText, pill: 'STEP 01 · PREPARE', coral: false },
    { Icon: MessageSquare, pill: 'LINE · @UFABETSH', coral: false },
    { Icon: Phone, pill: 'TEL · +66927363782', coral: false },
    { Icon: Mail, pill: 'OFFICIAL EMAIL', coral: false },
    { Icon: MapPin, pill: 'SA KAEO 27120', coral: true },
    { Icon: Crown, pill: 'VIP LINE OPTION', coral: false },
  ];

  const sportMarquee = [
    'FOOTBALL',
    'BASKETBALL',
    'TENNIS',
    'MUAY THAI',
    'BOXING',
    'MMA',
    'VOLLEYBALL',
    'CRICKET',
    'SNOOKER',
    'BADMINTON',
  ];

  return (
    <>
      {/* SECTION 09: SPORTS, REGIONAL LEAGUES DONUT, TOURNAMENTS & BETTING MARKETS */}
      <section id="sports" className="bg-aubergine border-b border-hairline">
        <div className="relative overflow-hidden py-16 sm:py-20 border-b border-hairline">
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/sports-arena.jpg"
              alt="Ufa multi-sport arena featuring football, basketball, tennis, and boxing"
              className="w-full h-full object-cover object-center opacity-68"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(16,11,28,0.88) 0%, rgba(16,11,28,0.55) 55%, rgba(16,11,28,0.82) 100%)',
              }}
            />
          </div>

          <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <SectionKicker
              icon={Trophy}
              label="15 GLOBAL & ASIAN SPORTS · 1,500+ WEEKLY MATCHES"
            />
            <h2
              data-mask-heading
              className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
            >
              Which <span className="text-gold-metallic">Sports</span> can Users Bet on Through Ufa?
            </h2>
            <ReadMoreClamp text={s9.intro} className="mt-4 max-w-4xl" />
          </div>
        </div>

        {/* Clean Seamless Infinite Sport Marquee Ribbon (ZERO stars/diamonds, ZERO blank tail!) */}
        <div className="bg-obsidian border-b border-hairline py-3 overflow-hidden">
          <div className="animate-marquee flex items-center text-[11.5px] font-semibold uppercase tracking-[0.16em] text-gold">
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center shrink-0">
                {[0, 1, 2].map((rep) => (
                  <div key={rep} className="flex items-center gap-7 pr-7 shrink-0">
                    {sportMarquee.map((sp) => (
                      <React.Fragment key={`${rep}-${sp}`}>
                        <span>{sp}</span>
                        <span className="w-px h-3 bg-gold/35 inline-block" aria-hidden="true" />
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <PaginatedTable
            headers={s9.sportsHeaders}
            rows={allSportsRows}
            pageSize={8}
            itemLabel="supported sports"
            filters={[
              'All 15 Sports',
              'Football',
              'Basketball',
              'Tennis',
              'Boxing',
              'MMA',
              'Muay Thai',
              'Cricket',
            ]}
            filterCol={0}
            fadeFrom="#160F29"
          />

          <SectionDivider className="my-14" />

          {/* H3: Which Football Leagues are Available on Ufa? + Regional Donut Strip */}
          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s9.h3Leagues}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            <TextWithAnchor text={s9.leaguesIntro} anchor={s9.leaguesAnchor} href="#sports" />
          </p>

          {/* EXACT 1-TO-1 FIGMA: Interactive 10 Football Leagues Regional Distribution Donut */}
          <div
            data-slide-x
            className="mt-6 surface-card-gold rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row items-center gap-6 lg:gap-8"
          >
            <InteractiveDonut
              segments={LEAGUE_REGION_SEGS}
              totalValue="10"
              totalLabel="LEAGUES"
              size={104}
              strokeW={12}
              activeIndex={activeLeagueReg}
              onHoverIndex={setActiveLeagueReg}
            />
            <div className="flex-1 w-full">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                DOMESTIC TOP DIVISIONS BY REGION (10 CONFIRMED LEAGUES)
              </div>
              <div className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-5">
                {LEAGUE_REGION_SEGS.map((seg, idx) => {
                  const isAct = activeLeagueReg === idx;
                  const isDim = activeLeagueReg !== null && activeLeagueReg !== idx;
                  return (
                    <div
                      key={seg.label}
                      onMouseEnter={() => setActiveLeagueReg(idx)}
                      onMouseLeave={() => setActiveLeagueReg(null)}
                      className={`cursor-pointer rounded-xl p-2 -m-2 transition-all duration-200 ${
                        isAct ? 'bg-obsidian/70' : ''
                      }`}
                      style={{ opacity: isDim ? 0.45 : 1 }}
                    >
                      <div className="flex items-center justify-between text-[12px]">
                        <span
                          className="font-bold tracking-wider"
                          style={{ color: seg.color }}
                        >
                          {seg.label}
                        </span>
                        <span className="font-semibold text-ink">{seg.cnt}</span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-obsidian overflow-hidden">
                        <div
                          data-bar-fill
                          className="h-full rounded-full"
                          style={{ width: seg.pct, backgroundColor: seg.color }}
                        />
                      </div>
                      <div className="mt-1.5 text-[11.5px] text-muted leading-snug">
                        {seg.list}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <PaginatedTable
            headers={s9.leaguesHeaders}
            rows={allLeaguesRows}
            pageSize={5}
            itemLabel="football leagues"
            fadeFrom="#160F29"
            className="mt-6"
          />

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s9.h3Tournaments}
          </h3>
          <ReadMoreClamp
            text={s9.tournamentsIntro}
            anchor={s9.tournamentsAnchor}
            anchorHref="#sports"
            className="mt-3"
          />
          <DataTable
            headers={s9.tournamentsHeaders}
            rows={s9.tournamentsRows}
            caption={s9.h3Tournaments}
            className="mt-6"
          />

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s9.h3Markets}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s9.marketsIntro}
          </p>
          <PaginatedTable
            headers={s9.marketsHeaders}
            rows={allMarketsRows}
            pageSize={7}
            itemLabel="sport market guides"
            fadeFrom="#160F29"
            className="mt-6"
          />
        </div>
      </section>

      {/* SECTION 10: CASINO GAMES, SLOT LOBBY, LIVE DEALERS & TABLE GAMES */}
      <section id="casino" className="bg-obsidian border-b border-hairline">
        <div className="relative overflow-hidden py-16 sm:py-20 border-b border-hairline">
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/casino-stage.jpg"
              alt="Ufa live casino studio and table games"
              className="w-full h-full object-cover object-center opacity-65"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(10,6,20,0.88) 0%, rgba(10,6,20,0.54) 55%, rgba(10,6,20,0.88) 100%)',
              }}
            />
          </div>

          <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 text-center">
            <SectionKicker
              icon={Sparkles}
              label="7 CASINO VERTICALS · LIVE DEALERS · 1 BAHT MIN SPIN"
            />
            <h2
              data-mask-heading
              className="mt-3 text-[28px] sm:text-[38px] font-extrabold tracking-tight text-ink"
            >
              Which <span className="text-gold-metallic">Casino Games</span> are Available on Ufa?
            </h2>
            <ReadMoreClamp
              text={s10.intro}
              anchor={s10.casinoAnchor}
              anchorHref="#casino"
              justified={false}
              className="mt-4 max-w-3xl mx-auto"
            />

            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              {[
                '● LIVE BACCARAT',
                '● LIVE ROULETTE',
                '● LIVE BLACKJACK',
                '● LIVE SIC BO',
                '1฿ MIN SLOTS',
              ].map((pill, i) => (
                <span
                  key={pill}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.12em] border ${
                    i < 4
                      ? 'bg-amethyst/80 text-coral border-coral/40'
                      : 'bg-gold/15 text-goldLight border-gold/45'
                  }`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-14">
          <DataTable headers={s10.catHeaders} rows={s10.catRows} caption={s10.h2} />
        </div>

        {/* FULL-BLEED VIBRANT SLOT LOBBY STAGE */}
        <div
          id="slots-lobby"
          className="relative overflow-hidden border-y border-gold/30 py-16 sm:py-20 bg-plum"
        >
          <div data-parallax-bg className="absolute inset-0 pointer-events-none">
            <img
              src="/images/slots-stage.jpg"
              alt="Ufa slot games vibrant golden reels showcase"
              className="w-full h-full object-cover object-center opacity-68"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,11,28,0.82) 0%, rgba(16,11,28,0.52) 50%, rgba(16,11,28,0.88) 100%)',
              }}
            />
          </div>

          <div className="relative max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <h3 data-mask-heading className="text-[24px] sm:text-[28px] font-extrabold text-ink">
              {s10.h3Slots}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
              <TextWithAnchor
                text={s10.slotsIntro}
                anchor={s10.slotsAnchor}
                href="#casino"
              />
            </p>

            <div
              data-reveal-grid
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {SLOT_TITLES.map((slot) => (
                <SpotlightCard
                  key={slot.name}
                  className={`rounded-2xl bg-plum/90 backdrop-blur-md border ${slot.border} p-5 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${slot.tagTone}`}
                    >
                      {slot.tag}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-gold-metallic text-obsidian">
                      1฿ MIN
                    </span>
                  </div>
                  <div className="mt-3 text-[20px] font-extrabold text-ink">{slot.name}</div>
                  <p className="mt-1.5 text-[12.5px] text-muted leading-snug">{slot.desc}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-plum">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
            <DataTable
              headers={s10.slotsHeaders}
              rows={s10.slotsRows}
              caption={s10.h3Slots}
            />

            <SectionDivider className="my-14" />

            <div>
              <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
                {s10.h3Live}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
                {s10.liveIntro}
              </p>

              <div
                data-reveal-grid
                className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
              >
                {s10.liveItems.map((item) => (
                  <div key={item.head} className="pt-4 border-t border-coral/45">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[15.5px] font-bold text-goldLight">{item.head}</h4>
                      <span className="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-coral/15 text-coral border border-coral/35 whitespace-nowrap">
                        ● LIVE HD
                      </span>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-muted prose-justified">
                      <TextWithAnchor
                        text={item.desc}
                        anchor={s10.liveAnchor}
                        href="#casino"
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <SectionDivider className="my-14" />

            <div>
              <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
                {s10.h3Table}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
                {s10.tableIntro}
              </p>

              <div
                data-reveal-grid
                className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {s10.tableItems.map((item) => (
                  <div key={item.head} className="pt-4 border-t border-gold/45">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[15.5px] font-bold text-ink flex items-center gap-1.5">
                        <Dice5 className="w-4 h-4 text-gold shrink-0" />
                        <span>{item.head}</span>
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-amethystHi text-goldLight border border-hairlineHi whitespace-nowrap">
                        FAST RNG
                      </span>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-muted prose-justified">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <SectionDivider className="my-14" />

            <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
              {s10.h3Other}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
              {s10.otherIntro}
            </p>
            <DataTable
              headers={s10.otherHeaders}
              rows={s10.otherRows}
              caption={s10.h3Other}
              className="mt-6"
            />
          </div>
        </div>
      </section>

      {/* SECTION 11: LITERAL PHOTOREALISTIC TITANIUM iPHONE + 7-STEP RAIL + MINI BET-TYPE DIAGRAMS */}
      <section id="mobile-betting" className="bg-aubergine border-b border-hairline py-16 sm:py-20">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <SectionKicker icon={Smartphone} label="TOUCH-FIRST LIVE MOBILE BET SLIP" />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            {s11.h2}
          </h2>
          <ReadMoreClamp text={s11.intro} className="mt-4" />

          {/* EXACT 1-TO-1 APPROVED FIGMA 3-COLUMN MOBILE SHOWCASE: Pure Transparent Titanium iPhone | Evenly Spaced 01-07 Connected Rail | Bet Types w/ Mini Diagrams */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Col 1: Pure Floating Transparent Titanium Smartphone with 3D Hardware Tilt (ZERO stand, ZERO bg, ZERO box border!) */}
            <div
              data-slide-x="left"
              className="lg:col-span-4 flex items-center justify-center py-2"
            >
              <Tilt3D maxDeg={6} className="w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[380px]">
                <img
                  src="/images/mobile-bet-phone.png"
                  alt="Ufa brushed-gold titanium smartphone displaying Hull City vs Leeds United and Bet Boost 7.56 slip"
                  className="w-full h-auto object-contain drop-shadow-[0_28px_48px_rgba(4,2,12,0.72)]"
                />
              </Tilt3D>
            </div>

            {/* Col 2: Interactive Evenly Distributed 7-Step Connected Milestone Rail */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral mb-5">
                7-STEP MOBILE BETTING WORKFLOW
              </div>
              <div data-reveal-grid className="flex-1 flex flex-col justify-between">
                {s11.steps.map((step, i) => {
                  const isLast = i === s11.steps.length - 1;
                  const isActive = activeMobStep === i;
                  return (
                    <div
                      key={step.num}
                      onMouseEnter={() => setActiveMobStep(i)}
                      onClick={() => setActiveMobStep(i)}
                      className={`relative flex items-stretch gap-4 cursor-pointer group ${
                        isLast ? '' : 'flex-1'
                      }`}
                    >
                      <div className="flex flex-col items-center shrink-0">
                        <span
                          className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 transition-all duration-300 ${
                            isActive
                              ? 'bg-gold-metallic text-obsidian scale-110 shadow-[0_0_14px_rgba(229,186,90,0.5)]'
                              : 'bg-amethystHi border border-hairlineHi text-goldLight group-hover:border-gold/65'
                          }`}
                        >
                          {step.num}
                        </span>
                        {!isLast ? (
                          <span
                            aria-hidden="true"
                            className={`w-[2px] flex-1 min-h-[28px] transition-colors duration-300 ${
                              isActive
                                ? 'bg-gradient-to-b from-coral to-gold/60'
                                : 'bg-hairlineHi'
                            }`}
                          />
                        ) : null}
                      </div>
                      <div className={isLast ? 'pb-0' : 'pb-6'}>
                        <h3
                          className={`text-[14.5px] font-bold leading-snug transition-colors duration-200 ${
                            isActive ? 'text-goldLight' : 'text-ink'
                          }`}
                        >
                          {step.head}
                        </h3>
                        <p className="mt-1 text-[13px] leading-[1.58] text-muted prose-justified">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Col 3: Which Bet Types can Users Select on Mobile? + Mini Visual Diagrams */}
            <div className="lg:col-span-4 flex flex-col">
              <h3 className="text-[20px] sm:text-[22px] font-bold text-ink">
                {s11.h3Types}
              </h3>
              <ReadMoreClamp text={s11.typesIntro} compact className="mt-2" />

              <div data-reveal-grid className="mt-4 space-y-3 flex-1">
                {s11.types.map((t, i) => {
                  const sp = betTypeSpecs[i];
                  return (
                    <div
                      key={t.head}
                      className="surface-card rounded-2xl p-4 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[14.5px] font-bold text-ink">{t.head}</h4>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold bg-obsidian border ${
                            sp.coral
                              ? 'border-coral/50 text-coral'
                              : 'border-gold/45 text-gold'
                          }`}
                        >
                          {sp.badge}
                        </span>
                      </div>

                      {/* Interactive Clickable Mini Visual Market Graphic */}
                      <div className="mt-2.5 p-1.5 rounded-lg bg-obsidian border border-hairline flex items-center gap-1.5">
                        {sp.pills.map((lbl, j) => (
                          <button
                            key={lbl}
                            type="button"
                            onClick={() =>
                              setBetTypeSel((prev) => {
                                const next = [...prev];
                                next[i] = j;
                                return next;
                              })
                            }
                            className={`flex-1 text-center py-1 rounded-md text-[10.5px] font-bold transition-all duration-200 ${
                              betTypeSel[i] === j
                                ? 'bg-gold-metallic text-obsidian shadow-sm shadow-gold/30'
                                : 'bg-amethyst text-muted hover:text-goldLight'
                            }`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>

                      <p className="mt-2 text-[12.5px] leading-[1.58] text-muted prose-justified">
                        {t.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <SectionDivider className="my-14" />

          {/* H3: Which Betting Categories are Available on Ufa Mobile? (Disciplined 3x2 Icon-Medallion Cards) */}
          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s11.h3Cat}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.72] text-muted prose-justified">
            {s11.catIntro}
          </p>
          <div
            data-reveal-grid
            className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {s11.cats.map((cat, i) => {
              const { Icon, pill, coral } = mobileCatSpecs[i];
              return (
                <div
                  key={cat.head}
                  className={`surface-card rounded-2xl p-5 hover:-translate-y-0.5 ${
                    cat.head === 'Live Casino' ? 'border-coral/45' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-9 h-9 rounded-xl bg-obsidian border flex items-center justify-center ${
                        coral
                          ? 'border-coral/50 text-coral'
                          : 'border-gold/45 text-gold'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-obsidian border ${
                        coral
                          ? 'border-coral/45 text-coral'
                          : 'border-gold/45 text-gold'
                      }`}
                    >
                      {pill}
                    </span>
                  </div>
                  <h4 className="mt-3.5 text-[16px] font-bold text-ink">{cat.head}</h4>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-muted prose-justified">
                    {cat.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Smooth CSS-Grid IN & OUT Animated Mobile Q&A Accordions */}
          <div className="mt-10 space-y-3">
            {mobileFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? 'bg-plum border-gold/45'
                      : 'bg-plum/65 border-hairline hover:border-hairlineHi'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <h4 className="text-[16px] sm:text-[17px] font-bold text-ink">
                      {faq.q}
                    </h4>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-180 text-coral' : 'rotate-0 text-dim'
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-[14.5px] leading-[1.72] text-muted prose-justified">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12: ACCOUNT HUB, SECURITY SHIELD, VISUAL RESPONSIBLE PLAY SUITE & VISUAL OPERATING HOURS SUPPORT SUITE */}
      <section id="account" className="bg-plum">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <SectionKicker
            icon={ShieldCheck}
            label="INTERACTIVE ACCOUNT HUB & SECURITY ARCHITECTURE"
            tone="gold"
          />
          <h2
            data-mask-heading
            className="mt-3 text-[28px] sm:text-[36px] font-extrabold tracking-tight text-ink"
          >
            {s12.h2}
          </h2>
          <ReadMoreClamp text={s12.intro} className="mt-4" />

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div data-slide-x="left" className="lg:col-span-5">
              <div className="h-full surface-card-gold rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/images/ufa-logo.png"
                        alt="Ufa account hub logo"
                        className="h-6 w-auto object-contain"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-dim">
                        MEMBER ACCOUNT HUB
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gold/15 text-goldLight border border-gold/40">
                      18+ VERIFIED ✓
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-obsidian/80 border border-hairline p-3">
                      <div className="text-[9.5px] font-semibold uppercase tracking-wider text-dim">
                        PENDING BETS
                      </div>
                      <div className="mt-1 text-[14px] font-bold text-goldLight">
                        Open Bets
                      </div>
                    </div>
                    <div className="rounded-xl bg-obsidian/80 border border-hairline p-3">
                      <div className="text-[9.5px] font-semibold uppercase tracking-wider text-dim">
                        SETTLED BETS
                      </div>
                      <div className="mt-1 text-[14px] font-bold text-ink">
                        Final Result
                      </div>
                    </div>
                    <div className="rounded-xl bg-obsidian/80 border border-hairline p-3">
                      <div className="text-[9.5px] font-semibold uppercase tracking-wider text-dim">
                        LINKED RAIL
                      </div>
                      <div className="mt-1 text-[14px] font-bold text-gold">Bank &amp; OTP</div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.1em]">
                      <span className="text-muted">RESPONSIBLE SPENDING LIMIT</span>
                      <span className="text-coral">WEEKLY / MONTHLY</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-obsidian overflow-hidden">
                      <div
                        data-bar-fill
                        className="h-full w-2/3 rounded-full bg-gradient-to-r from-coral to-gold"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline space-y-2.5 text-[12.5px]">
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-dim">
                    RECENT ACCOUNT ACTIVITY
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Account Activity · Recent Logins</span>
                    <span className="text-goldLight font-semibold">Verified</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Deposit · Bank Account Transfer</span>
                    <span className="text-gold font-semibold">100 baht min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Betting Records · Date &amp; Status</span>
                    <span className="text-coral font-semibold">Filterable</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-reveal-grid
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-6"
            >
              {s12.manageSteps.map((step) => (
                <div key={step.num} className="pt-3.5 border-t border-gold/40">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amethystHi border border-gold/40 flex items-center justify-center text-[11px] font-bold text-gold">
                      {step.num}
                    </span>
                    <h3 className="text-[15px] font-bold text-ink">{step.head}</h3>
                  </div>
                  <ReadMoreClamp text={step.desc} compact className="mt-2" />
                </div>
              ))}
            </div>
          </div>

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s12.h3History}
          </h3>
          <ReadMoreClamp text={s12.historyIntro} className="mt-3" />
          <DataTable
            headers={s12.historyHeaders}
            rows={s12.historyRows}
            caption={s12.h3History}
            className="mt-6"
          />

          <SectionDivider className="my-14" />

          <h3 data-mask-heading className="text-[22px] sm:text-[26px] font-bold text-ink">
            {s12.h3Protect}
          </h3>
          <ReadMoreClamp text={s12.protectIntro} className="mt-3" />

          {/* EXACT 1-TO-1 APPROVED FIGMA: 3-LAYER CONNECTED SECURITY FLOW CONTAINER */}
          <div
            data-slide-x
            className="mt-7 rounded-2xl border border-gold/30 bg-obsidian/80 p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
              {[
                {
                  layer: 'LAYER 01 · REGISTRATION',
                  title: 'SMS OTP Phone Verification',
                  desc: 'Confirms registered mobile number belongs directly to the account owner.',
                  coral: false,
                },
                {
                  layer: 'LAYER 02 · ACCOUNT LINK',
                  title: 'Matching Bank or Wallet Name',
                  desc: 'Links payouts exclusively to the Bank Account or True Money Wallet under your name.',
                  coral: false,
                },
                {
                  layer: 'LAYER 03 · WITHDRAWAL',
                  title: 'Confirmed Payout & Session Lock',
                  desc: 'Verifies each payout request and protects credentials across shared devices.',
                  coral: true,
                },
              ].map((l, idx) => (
                <React.Fragment key={l.layer}>
                  <div
                    className={`md:col-span-3 rounded-xl bg-aubergine/90 border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                      l.coral
                        ? 'border-coral/40 hover:border-coral/70'
                        : 'border-gold/35 hover:border-gold/65'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] ${
                        l.coral ? 'text-coral' : 'text-gold'
                      }`}
                    >
                      <span>{l.layer}</span>
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <div className="mt-2.5 text-[15.5px] font-bold text-ink">{l.title}</div>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">{l.desc}</p>
                  </div>
                  {idx < 2 ? (
                    <div className="md:col-span-1 flex items-center justify-center text-gold/75">
                      <span className="hidden md:block flex-1 border-t border-dashed border-gold/55" />
                      <ArrowRight className="w-4 h-4 rotate-90 md:rotate-0 shrink-0" />
                    </div>
                  ) : null}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div
            data-reveal-grid
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7"
          >
            {s12.security.map((step, i) => {
              const isRow2 = i >= 3;
              return (
                <div
                  key={step.num}
                  className={`pt-4 border-t ${isRow2 ? 'border-coral/45' : 'border-gold/45'}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-amethystHi border ${
                        isRow2
                          ? 'border-coral/45 text-coral'
                          : 'border-gold/45 text-gold'
                      }`}
                    >
                      {step.num}
                    </span>
                    <h4 className="text-[15px] font-bold text-ink">{step.head}</h4>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-muted prose-justified">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FULL-BLEED SYMMETRICAL CONCIERGE RIBBON */}
        <div
          className="border-y border-gold/30 py-10"
          style={{
            background: 'linear-gradient(100deg, #160F29 0%, #291C4A 50%, #160F29 100%)',
          }}
        >
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <div
              data-reveal-grid
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-hairlineHi"
            >
              <div className="lg:pr-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-[20px] font-extrabold text-ink">
                    <MessageSquare className="w-5 h-5 text-gold shrink-0" />
                    <span>@UFABETSH</span>
                  </div>
                  <CopyPillButton value="@UFABETSH" label="Copy" />
                </div>
                <div className="mt-1.5 text-[13px] font-semibold text-gold">
                  Official Line Support
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  Quick questions about accounts, deposits, and bets
                </div>
              </div>

              <div className="lg:px-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-[20px] font-extrabold text-ink">
                    <Phone className="w-5 h-5 text-goldLight shrink-0" />
                    <span>+66927363782</span>
                  </div>
                  <CopyPillButton value="+66927363782" label="Copy" />
                </div>
                <div className="mt-1.5 text-[13px] font-semibold text-goldLight">
                  Direct Phone Line
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  Voice support for urgent account problems
                </div>
              </div>

              <div className="lg:px-6">
                <div className="flex items-center gap-2.5 text-[20px] font-extrabold text-ink">
                  <Clock className="w-5 h-5 text-gold shrink-0" />
                  <span>24 Hours / 7 Days</span>
                </div>
                <div className="mt-1.5 text-[13px] font-semibold text-gold">
                  Online Support Desk
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  Head Office: Mon-Fri 9:00-18:00
                </div>
              </div>

              <div className="lg:pl-6">
                <div className="flex items-center gap-2.5 text-[20px] font-extrabold text-ink">
                  <MapPin className="w-5 h-5 text-coral shrink-0" />
                  <span>Sa Kaeo Head Office</span>
                </div>
                <div className="mt-1.5 text-[13px] font-semibold text-coral">
                  Aranyaprathet District
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  11 Ban Na Suan, Sa Kaeo 27120
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EXACT 1-TO-1 FIGMA: VISUAL RESPONSIBLE GAMBLING SUITE + VISUAL CUSTOMER SUPPORT SUITE (ZERO TEXT WALL!) */}
        <div className="bg-aubergine py-16 sm:py-20">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            {/* PART A: INTERACTIVE 5-TOOL RADIAL RING + 5 ICON-MEDALLION SAFEGUARD CARDS */}
            <div id="responsible-play" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <SectionKicker
                  icon={HeartHandshake}
                  label="18+ RESPONSIBLE PLAY · 5 CORE SAFEGUARDS"
                  tone="coral"
                />
                <h3
                  data-mask-heading
                  className="mt-2.5 text-[22px] sm:text-[26px] font-bold text-ink"
                >
                  {s12.h3Responsible}
                </h3>
                <ReadMoreClamp text={s12.respIntro} className="mt-3" />
              </div>

              <div data-slide-x className="lg:col-span-5">
                <div className="surface-card border-coral/40 rounded-2xl p-5 flex items-center gap-5">
                  <InteractiveDonut
                    segments={SAFEGUARD_RING_SEGS}
                    totalValue="18+"
                    totalLabel="5 TOOLS"
                    size={98}
                    strokeW={11}
                    centerTone="text-coral"
                    activeIndex={activeSafeguard}
                    onHoverIndex={setActiveSafeguard}
                  />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-coral">
                      PLAYER PROTECTION FRAMEWORK
                    </div>
                    <div className="mt-1 text-[14px] font-bold text-ink leading-snug">
                      Age Gate · Budget Cap · Breaks · Warning Signs · Helplines
                    </div>
                    <p className="mt-1 text-[12.5px] text-muted leading-snug">
                      Fix a personal weekly or monthly budget before placing the first bet.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-reveal-grid
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
            >
              {s12.responsible.map((item, i) => {
                const { Icon, tag, coral } = respSpecs[i];
                const isAct = activeSafeguard === i;
                return (
                  <div
                    key={item.head}
                    onMouseEnter={() => setActiveSafeguard(i)}
                    onMouseLeave={() => setActiveSafeguard(null)}
                    className={`rounded-2xl p-5 flex flex-col transition-all duration-250 hover:-translate-y-0.5 ${
                      isAct
                        ? 'surface-card-gold shadow-lg shadow-gold/15'
                        : coral
                        ? 'surface-card border-coral/40'
                        : 'surface-card'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl bg-obsidian border flex items-center justify-center ${
                          coral
                            ? 'border-coral/50 text-coral'
                            : 'border-gold/45 text-gold'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-obsidian border ${
                          coral
                            ? 'border-coral/45 text-coral'
                            : 'border-gold/45 text-gold'
                        }`}
                      >
                        {tag}
                      </span>
                    </div>
                    <h4 className="mt-3.5 text-[15.5px] font-bold text-ink">{item.head}</h4>
                    <ReadMoreClamp text={item.desc} compact className="mt-2" />
                  </div>
                );
              })}
            </div>

            <SectionDivider className="my-14" />

            {/* PART B: OPERATING HOURS TIMELINE COMPARISON CHART + 2x3 CHANNEL STEP CARDS */}
            <div id="customer-support" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <SectionKicker
                  icon={MessageSquare}
                  label="VERIFIED SUPPORT CHANNELS · 6-STEP ENQUIRY GUIDE"
                  tone="gold"
                />
                <h3
                  data-mask-heading
                  className="mt-2.5 text-[22px] sm:text-[26px] font-bold text-ink"
                >
                  {s12.h3Support}
                </h3>
                <ReadMoreClamp text={s12.supIntro} className="mt-3" />
              </div>

              <div data-slide-x className="lg:col-span-6">
                <div className="surface-card-gold rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                    VERIFIED OPERATING HOURS COMPARISON
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                      <span className="font-semibold text-ink">
                        Online Support (Line @UFABETSH &amp; Phone)
                      </span>
                      <span className="text-[11px] font-bold text-gold">24 HOURS / DAY</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-obsidian overflow-hidden">
                      <div
                        data-bar-fill
                        className="h-full w-full rounded-full bg-gradient-to-r from-coral to-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                      <span className="font-semibold text-ink">
                        Sa Kaeo Head Office (Mon-Fri)
                      </span>
                      <span className="text-[11px] font-bold text-goldLight">
                        09:00 TO 18:00
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-obsidian overflow-hidden relative">
                      <div
                        data-bar-fill
                        className="h-full rounded-full bg-gold-metallic absolute top-0"
                        style={{ left: '37.5%', width: '37.5%' }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10.5px] font-medium text-dim pt-1">
                    {['00:00', '06:00', '09:00', '12:00', '18:00', '24:00'].map((tm) => (
                      <span key={tm}>{tm}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              data-reveal-grid
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {s12.support.map((step, i) => {
                const { Icon, pill, coral } = supSpecs[i];
                return (
                  <div
                    key={step.num}
                    className="surface-card rounded-2xl p-5 flex flex-col hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl bg-obsidian border flex items-center justify-center ${
                          coral
                            ? 'border-coral/50 text-coral'
                            : 'border-gold/45 text-gold'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-obsidian border ${
                          coral
                            ? 'border-coral/45 text-coral'
                            : 'border-gold/45 text-gold'
                        }`}
                      >
                        {pill}
                      </span>
                    </div>
                    <h4 className="mt-3.5 text-[15.5px] font-bold text-ink">{step.head}</h4>
                    <p className="mt-2 text-[13.5px] leading-[1.62] text-muted prose-justified">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TIER 0: OBSIDIAN FOOTER */}
      <footer className="bg-obsidian pt-14 pb-10 border-t border-gold/30">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-hairline">
            <div className="lg:col-span-4">
              <img
                src="/images/ufa-logo.png"
                alt="Ufa official gold logo"
                className="h-9 w-auto object-contain"
              />
              <p className="mt-4 text-[13.5px] leading-[1.7] text-muted">
                Ufa (ufainc.) sports betting, live football scores, casino lobby, and verified member account guide. Support Line: @UFABETSH · Tel: +66927363782.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-coral/10 border border-coral/35 text-[11.5px] font-semibold text-coral">
                <span>18+</span>
                <span>Play Responsibly · 11 Ban Na Suan, Sa Kaeo 27120</span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                PLATFORM
              </div>
              <ul className="space-y-2 text-[13.5px] text-muted">
                <li>
                  <a href="#what-is-ufa" className="hover:text-gold transition-colors">
                    What is Ufa?
                  </a>
                </li>
                <li>
                  <a href="#access" className="hover:text-gold transition-colors">
                    Official Address (Ufainc.)
                  </a>
                </li>
                <li>
                  <a href="#app-steps" className="hover:text-gold transition-colors">
                    Mobile App (Android &amp; iOS)
                  </a>
                </li>
                <li>
                  <a href="#register" className="hover:text-gold transition-colors">
                    Register on Ufa
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                SPORTSBOOK
              </div>
              <ul className="space-y-2 text-[13.5px] text-muted">
                <li>
                  <a href="#live-football" className="hover:text-gold transition-colors">
                    Live Football Fixtures
                  </a>
                </li>
                <li>
                  <a href="#bet-boost" className="hover:text-gold transition-colors">
                    Football Bet Boost
                  </a>
                </li>
                <li>
                  <a href="#news" className="hover:text-gold transition-colors">
                    Football News &amp; Results
                  </a>
                </li>
                <li>
                  <a href="#sports" className="hover:text-gold transition-colors">
                    Sports &amp; Leagues
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                CASINO
              </div>
              <ul className="space-y-2 text-[13.5px] text-muted">
                <li>
                  <a href="#casino" className="hover:text-gold transition-colors">
                    Casino Games
                  </a>
                </li>
                <li>
                  <a href="#casino" className="hover:text-gold transition-colors">
                    Slot Games
                  </a>
                </li>
                <li>
                  <a href="#casino" className="hover:text-gold transition-colors">
                    Live Casino Games
                  </a>
                </li>
                <li>
                  <a href="#casino" className="hover:text-gold transition-colors">
                    Table &amp; Specialty Games
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                ACCOUNT &amp; HELP
              </div>
              <ul className="space-y-2 text-[13.5px] text-muted">
                <li>
                  <a href="#deposits" className="hover:text-gold transition-colors">
                    Deposits &amp; Withdrawals
                  </a>
                </li>
                <li>
                  <a href="#events" className="hover:text-gold transition-colors">
                    Bonuses &amp; VIP Conditions
                  </a>
                </li>
                <li>
                  <a href="#mobile-betting" className="hover:text-gold transition-colors">
                    Mobile Betting Guide
                  </a>
                </li>
                <li>
                  <a href="#account" className="hover:text-gold transition-colors">
                    Contact Support (@UFABETSH)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-dim">
            <span>© 2026 Ufa (ufainc.). All rights reserved.</span>
            <span>
              18+ Responsible Play · Head Office Mon-Fri 9:00-18:00 · 24/7 Online Support
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
