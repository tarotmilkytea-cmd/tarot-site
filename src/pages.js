export const SITE_URL = 'https://tarot-site-topaz.vercel.app';
export const pages = [
  { path: '/about-charlotte/', title: 'About Tarot Milky Tea (타로밀키티) & Charlotte', description: 'Meet Charlotte, the reader behind Tarot Milky Tea (타로밀키티). Explore her personal readings, written approach and official Instagram @tarot.milkytea.', label: 'About Charlotte' },
  { path: '/', title: 'Tarot Milky Tea (타로밀키티) | Personal Tarot & Astrology', description: 'Tarot Milky Tea (타로밀키티), by Charlotte. Personal tarot, astrology and Symbolon readings by email, from $9. Official Instagram: @tarot.milkytea.', label: 'Home' },
  { path: '/readings/', title: 'Choose Your Personal Reading | Tarot Milky Tea', description: 'Compare personal tarot, astrology and Symbolon readings by question, price, format and delivery time. Choose your reading with Charlotte.', label: 'Readings' },
  { path: '/readings/2027-year-ahead/', title: '2027 Year Ahead Astrology & Tarot Reading | Tarot Milky Tea', description: 'Your 2027 Cosmic Map: 12 months of personal transits, key dates and a 12-card tarot spread. $99 USD, PDF by email within 10 days of payment.', label: '2027 Year Ahead', products: ['year-ahead-2027'] },
  { path: '/readings/love-relationships/', title: 'Love Tarot & Relationship Symbolon Readings | Tarot Milky Tea', description: 'Explore mixed signals and relationship patterns with Charlotte. Personal Symbolon readings from $35 or tarot and birth-chart readings for $49.', label: 'Love & relationships', products: ['whats-on-their-mind', 'cosmic-clarity'] },
  { path: '/readings/email-tarot/', title: 'Personal Tarot Readings by Email | Tarot Milky Tea', description: 'A personal tarot reading without scheduling a call. Compare a $9 one-card email reading with $25 and $49 tarot and astrology PDF options.', label: 'Email tarot', products: ['quick-check', 'quick-glimpse', 'cosmic-clarity'] },
  { path: '/sample-readings/', title: 'Sample Tarot Reading: What a Written Reading Looks Like | Tarot Milky Tea', description: 'Read an illustrative tarot example: the question, card interpretation, everyday context and reflection. See the format before choosing a personal reading.', label: 'Sample reading' },
];
export function findPage(path) {
  const normalized = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
  return pages.find(page => page.path === normalized);
}
