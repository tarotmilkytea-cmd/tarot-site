const shopEmail = 'tarotmilkytea@gmail.com';

const symbolonProducts = [
  ['12 Symbolon Relationship Spreads', 12, 'Printable PDF', 'Twelve spreads for exploring mixed signals, relationship questions and the choices in front of you.'],
  ['One Question, One Card', 21, 'Personal reading · PDF', 'Send Charlotte one question for a handwritten Symbolon interpretation, delivered as a PDF.'],
  ["What They’re Really Thinking", 60, 'Personal reading · PDF', 'Explore the dynamic between you through Symbolon cards and birth chart symbolism.'],
  ['Chart + Symbolon Blueprint', 69, 'Personal reading · PDF', 'A personal reading of your natal chart and Symbolon cards, with a focus on life purpose and timing.'],
  ['The Repeating Pattern', 99, 'Personal reading · PDF', 'An in-depth, 30-plus-page reading exploring a pattern that keeps showing up in your life.'],
];

function OrderLink({ name, price, children }) {
  const subject = encodeURIComponent('Order request: ' + name);
  const body = encodeURIComponent('Hi Charlotte,\n\nI would like to order ' + name + ' (USD ' + price + '). Please send me the payment and delivery details.\n\nThank you!');
  return <a className="button" href={`mailto:${shopEmail}?subject=${subject}&body=${body}`} aria-label={`Request ${name} by email`}>{children}</a>;
}

export default function JournalsSection() {
  return (
    <section className="journals-section section-pad" id="journals" aria-labelledby="journals-title" data-analytics-section="journals">
      <h2 id="journals-title">Journals, Books &amp; Symbolon Readings</h2>
      <p style={{textAlign: 'center', margin: '0 auto 2rem', maxWidth: '56ch'}}>Choose a digital title or personal reading below to request it by email. Charlotte will reply with payment and delivery details.</p>
      <div className="journals-grid">
        <article className="journal-card">
          <img src="/images/shadow-mirror.webp" alt="The Shadow Mirror cover" loading="lazy" />
          <div>
            <h3>The Shadow Mirror: 30 Day Shadow Work Journal</h3>
            <p className="journal-format">Paperback, $17.99</p>
            <p>Thirty days with one card and three questions, built on the method I use in my private readings.</p>
            <a className="button" href="https://www.amazon.com/dp/B0HRB3HRBL" target="_blank" rel="noopener noreferrer">Get it on Amazon</a>
            <p className="journal-format">Printable 30-Day Symbolon Journal · <a className="button" href="https://www.amazon.com/dp/B0HRB3HRBL" target="_blank" rel="noopener noreferrer">Get it on Amazon</a>5</p>
            <OrderLink name="The Shadow Mirror — printable Symbolon journal" price={15}>Request the PDF</OrderLink>
          </div>
        </article>
        <article className="journal-card">
          <img src="/images/cosmic-feelings-journal.webp" alt="2027 Cosmic Feelings Journal cover" loading="lazy" />
          <div>
            <h3>2027 Cosmic Feelings Journal</h3>
            <p className="journal-format">Digital PDF · $16.99 · Paperback coming soon</p>
            <p>365 dated pages. Each day carries that day's Moon sign, one question, and room to write what you actually felt.</p>
            <div className="journal-actions">
              <OrderLink name="2027 Cosmic Feelings Journal" price={16.99}>Request the digital journal</OrderLink>
            </div>
          </div>
        </article>
        {symbolonProducts.map(([name, price, format, description]) => (
          <article className="journal-card" style={{ display: 'block' }} key={name}>
            <h3>{name}</h3>
            <p className="journal-format">{format} · ${price}</p>
            <p>{description}</p>
            <OrderLink name={name} price={price}>Request by email</OrderLink>
          </article>
        ))}
      </div>
    </section>
  );
}
