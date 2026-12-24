import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// Code is never the first thing on a page, so this font is not preloaded.
const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  preload: false,
});

/** Class names for the `html` element that define the font variables. */
export const fontVariables = `${inter.variable} ${jetBrainsMono.variable}`;
