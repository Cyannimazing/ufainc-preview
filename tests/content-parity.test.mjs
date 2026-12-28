import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const data = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/data/ufa_content.json'), 'utf8')
);

const REQUIRED_HEADINGS = [
  'Ufa: Sports Betting, Live Football, Casino Games, Platform Features',
  'What is Ufa?',
  'Which Betting Services are Available on Ufa?',
  'What are the Ufa VIP Account Conditions?',
  'How can Users Access Ufa?',
  'What is the Official Ufa Website Address?',
  'How does Ufa Website Access Work?',
  'Which Access Restrictions Apply to Ufa?',
  'How does the Ufa Mobile App Work?',
  'How can users Download the Ufa Mobile App?',
  'Is the Ufa Mobile App Safe to use?',
  'Which Football Matches are Available Live on Ufa?',
  'Which Football Leagues are Featured in Live Betting?',
  'How can users Follow Live Football Scores?',
  'How can Users Register on Ufa?',
  'Which Requirements Apply to Ufa Registration?',
  'Which Languages does Ufa Support?',
  'Which Deposit Methods are Available on Ufa?',
  'How do Ufa Withdrawals Work?',
  'Which Payment Conditions Should users Know?',
  'What is Ufa Football Bet Boost?',
  'Which Matches are Eligible for Bet Boost?',
  'How are Bet Boost Payouts Calculated?',
  'What Football News is Available on Ufa?',
  'Which Football Stories Are Currently Trending?',
  'Which Football Matches Have Finished?',
  'Which Football Events are Coming Up on Ufa?',
  'Which Featured Football Events Should Users Follow?',
  'Which Bonuses are Available on Ufa?',
  'What Conditions Apply to Ufa Bonuses?',
  'Which Sports can Users Bet on Through Ufa?',
  'Which Football Leagues are Available on Ufa?',
  'Which Football Tournaments can Users Follow?',
  'Which Betting Markets are Available for Different Sports?',
  'Which Casino Games are Available on Ufa?',
  'What Slot Games can Users Play on Ufa?',
  'Which Live Casino Games are Available?',
  'Which Table Games are Available on Ufa?',
  'Which Other Casino Games can Users Explore?',
  'How can Users Place Bets Through Ufa Mobile Services?',
  'Which Betting Categories are Available on Ufa Mobile?',
  'Which Bet Types can Users Select on Mobile?',
  'Can Users Place Sports Bets Through Ufa Mobile?',
  'Can Users Bet on Football Through Ufa Mobile?',
  'How can Users Manage Their Ufa Accounts?',
  'How can Users Check Their Betting History?',
  'How does Ufa Protect User Transactions?',
  'What Responsible Gambling Resources Are Available?',
  'How can Users Contact Ufa Customer Support?',
];

const REQUIRED_ANCHORS = [
  'Register on Ufa',
  'Football Leagues',
  'Football Tournaments',
  'Casino Games',
  'Slot Games',
  'Live Casino Games',
];

const BANNED_MADEUP_PATTERNS = [
  /(?<![\d.])2\.45(?![\d])/,
  /(?<![\d.])3\.30(?![\d])/,
  /(?<![\d.])2\.85(?![\d])/,
  /(?<![\d.])4\.60(?![\d])/,
  /(?<![\d.])3\.90(?![\d])/,
  /12,450\.00/,
  /13\.69°/,
  /65% OF BUDGET/,
  /2 Active/,
  /14 Records/,
  /10 paylines/,
  /0x rollover on jackpot wins/,
  /Built by Cyril AI/,
  /✦/,
  /◆/,
  /◇/,
  /—/,
  /–/,
];

const componentFiles = [
  'src/app/layout.jsx',
  'src/app/page.jsx',
  'src/components/Primitives.jsx',
  'src/components/InteractiveNavAndChrome.jsx',
  'src/components/InteractiveCharts.jsx',
  'src/components/HeroAndOverview.jsx',
  'src/components/AccessLiveRegister.jsx',
  'src/components/PaymentsBoostNewsEvents.jsx',
  'src/components/SportsCasinoMobileAccount.jsx',
];

const allCodeAndData =
  JSON.stringify(data) +
  '\n' +
  componentFiles
    .map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8'))
    .join('\n');

test('All 49 verbatim brief & doc headings are present', () => {
  const missing = REQUIRED_HEADINGS.filter((h) => !allCodeAndData.includes(h));
  assert.deepEqual(missing, [], `Missing headings: ${missing.join(', ')}`);
});

test('All 6 required brief anchor texts are present', () => {
  const missing = REQUIRED_ANCHORS.filter((a) => !allCodeAndData.includes(a));
  assert.deepEqual(missing, [], `Missing anchors: ${missing.join(', ')}`);
});

test('Zero made-up numbers, invented odds, fake balances, or banned dashes exist', () => {
  const found = BANNED_MADEUP_PATTERNS.filter((re) => re.test(allCodeAndData)).map(String);
  assert.deepEqual(found, [], `Found banned/made-up patterns: ${found.join(', ')}`);
});

test('All 10 studio artwork & transparent logo assets exist in public/images', () => {
  const requiredImages = [
    'ufa-logo.png',
    'hero-stadium.jpg',
    'vip-skybox.jpg',
    'mobile-app.jpg',
    'bet-boost.jpg',
    'football-news.jpg',
    'bonuses-stage.jpg',
    'sports-arena.jpg',
    'casino-stage.jpg',
    'slots-stage.jpg',
    'mobile-bet-phone.jpg',
  ];
  for (const img of requiredImages) {
    assert.equal(
      fs.existsSync(path.join(ROOT, 'public/images', img)),
      true,
      `Missing image: public/images/${img}`
    );
  }
});
