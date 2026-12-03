import { useEffect } from 'react';
import { startSectionTracking } from './analytics.js';
import App from './App.jsx';
import ReadingPage from './ReadingPage.jsx';
import { findPage } from './pages.js';

export default function Site({ path, buildTime }) {
  useEffect(() => startSectionTracking(), [path]);
  const page = findPage(path);
  if (!page) return <main className="detail-main detail-hero"><h1>That page is not here.</h1><p><a href="/readings/">Find your reading</a> or <a href="/">return to the tea room</a>.</p></main>;
  return path === '/' ? <App buildTime={buildTime} /> : <ReadingPage page={page} buildTime={buildTime} />;
}
