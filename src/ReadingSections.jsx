export const readingPaths = [
  { href: '/readings/love-relationships/', title: 'Love & relationships', text: 'Mixed signals, a difficult conversation, or a connection on your mind.', note: 'Symbolon & tarot options from $35' },
  { href: '/readings/email-tarot/', title: 'A question or crossroads', text: 'One focused question or a closer look at a repeating pattern.', note: 'Personal email readings from $9' },
  { href: '/readings/2027-year-ahead/', title: 'Your 2027', text: 'Twelve months of personal transits, key dates and tarot.', note: 'Your Cosmic Map · $99' },
];

export function ReadingPaths() {
  return <section className="reading-paths section-pad" aria-labelledby="paths-heading" data-analytics-section="readingsections-1">
    <p className="eyebrow">Start with what is on your mind</p>
    <h2 id="paths-heading">A little room for <em>your question.</em></h2>
    <div className="path-grid">{readingPaths.map(path => <a key={path.href} href={path.href} className="path-card">
      <h3>{path.title}</h3><p>{path.text}</p><span>{path.note}</span><strong>Explore this reading ↗</strong>
    </a>)}</div>
  </section>;
}

export function SamplePreview() {
  return <section className="sample-preview section-pad" aria-labelledby="sample-heading" data-analytics-section="readingsections-2">
    <div><p className="eyebrow">Real readings · personal details removed</p><h2 id="sample-heading">A reading you can <em>return to.</em></h2>
      <p>Look inside actual readings by Charlotte. See original PDF pages, the questions different reports explore, and how a reading closes with something to take into your day.</p>
      <a className="text-link" href="/sample-readings/">Explore real reading samples ↗</a></div>
    <div className="sample-paper"><span className="eyebrow">From a past Deep Dive reading</span>
      <h3>A question to sit with</h3><blockquote>If you allowed one person to carry one specific piece of this transition for you — not the whole thing, just one piece — what would you hand them, and who would you hand it to?</blockquote>
      <p className="small-note">An actual excerpt. Identifying details are removed from the public PDF.</p></div>
  </section>;
}
