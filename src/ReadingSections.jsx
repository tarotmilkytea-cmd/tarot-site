export const readingPaths = [
  { href: '/readings/love-relationships/', title: 'Love & relationships', text: 'Mixed signals, a difficult conversation, or a connection on your mind.', note: 'Symbolon & tarot options from $35' },
  { href: '/readings/email-tarot/', title: 'A question or crossroads', text: 'One focused question or a closer look at a repeating pattern.', note: 'Personal email readings from $9' },
  { href: '/readings/2027-year-ahead/', title: 'Your 2027', text: 'Twelve months of personal transits, key dates and tarot.', note: 'Your Cosmic Map · $99' },
];

export function ReadingPaths() {
  return <section className="reading-paths section-pad" aria-labelledby="paths-heading">
    <p className="eyebrow">Start with what is on your mind</p>
    <h2 id="paths-heading">A little room for <em>your question.</em></h2>
    <div className="path-grid">{readingPaths.map(path => <a key={path.href} href={path.href} className="path-card">
      <h3>{path.title}</h3><p>{path.text}</p><span>{path.note}</span><strong>Explore this reading ↗</strong>
    </a>)}</div>
  </section>;
}

export function SamplePreview() {
  return <section className="sample-preview section-pad" aria-labelledby="sample-heading">
    <div><p className="eyebrow">Before you book</p><h2 id="sample-heading">A reading you can <em>return to.</em></h2>
      <p>See how a question becomes a written reflection, with an interpretation, a real-life example and something to consider next.</p>
      <a className="text-link" href="/sample-readings/">Read an illustrative sample ↗</a></div>
    <div className="sample-paper"><span className="eyebrow">Illustrative excerpt · not a client reading</span>
      <h3>“Should I reach out, or wait?”</h3><p>Imagine drawing the Two of Swords. In this example, the pause is less about finding the perfect message and more about deciding what you need from the conversation.</p>
      <p>A useful next question: What would a clear, mutual response look like to you?</p></div>
  </section>;
}
