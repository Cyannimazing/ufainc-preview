import { Prompt } from 'next/font/google';
import './globals.css';

const prompt = Prompt({
  subsets: ['latin', 'thai'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-prompt',
  display: 'swap',
});

export const metadata = {
  title: 'Ufa: Sports Betting, Live Football, Casino Games, Platform Features',
  description:
    'Ufa brings football markets, live match coverage, and a full casino lobby together under one member login on Ufainc.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${prompt.variable} scroll-smooth`}>
      <body className="bg-plum text-ink font-prompt antialiased selection:bg-gold/30 selection:text-goldLight overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
