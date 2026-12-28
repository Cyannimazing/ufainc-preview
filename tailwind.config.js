/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0614',
        plum: '#100B1C',
        aubergine: '#160F29',
        amethyst: '#1F1538',
        amethystHi: '#291C4A',
        hairline: '#2E214D',
        hairlineHi: '#41306B',
        gold: '#E5BA5A',
        goldLight: '#F6DC8C',
        goldDeep: '#BD8924',
        coral: '#FF4B6E',
        violetLink: '#A78BFA',
        mint: '#22C58B',
        ink: '#F8F7FC',
        muted: '#BEB8D4',
        dim: '#8D84AB',
      },
      fontFamily: {
        prompt: ['var(--font-prompt)', 'Prompt', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1280px',
      },
    },
  },
  plugins: [],
};
