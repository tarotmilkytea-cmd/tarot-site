import { useEffect, useRef, useState } from 'react';
import { allProducts, concerns, testimonials } from './data';

import JournalsSection from './JournalsSection';
import { BookingLink, useReadingView } from './booking.jsx';
import { ReadingPaths, SamplePreview } from './ReadingSections.jsx';

const INSTAGRAM_URL = 'https://www.instagram.com/tarot.milkytea/';
const Arrow = () => <span aria-hidden="true">↗</span>;
const Ribbon = () => <svg className="tea-ribbon" viewBox="0 0 130 76" aria-hidden="true"><path d="M62 29C44 7 12 2 17 25C20 42 48 38 62 29Z" fill="#b2cadd"/><path d="M68 29C86 7 118 2 113 25C110 42 82 38 68 29Z" fill="#c5d8e7"/><path d="M60 32C56 45 44 57 35 61L49 62L56 72C62 57 66 43 65 32" fill="#adc6da"/><path d="M69 31C74 44 81 53 97 60L84 63L78 71C69 56 65 44 65 32" fill="#bfd3e3"/><path d="M60 23Q65 20 70 24L69 35Q65 38 60 34Z" fill="#8eaec6"/><path d="M22 20Q38 20 58 29M109 20Q91 20 73 29M62 39L54 60M70 40L81 59" fill="none" stroke="#eff6fa" strokeWidth="1.5" opacity=".85"/></svg>;
const faqs = [
  ['How does booking work?', 'Choose your service in the Google Form. Charlotte will email you within 12 hours with your PayPal link or invoice and any personal questions needed for your reading. Your delivery window begins after payment is confirmed. The form sends a request; payment follows by email.'],
  ["I don't know my birth time. Can I still book?", 'Yes. Tell me your birth time is unknown rather than guessing. We can explore the available chart information, but houses and some Moon interpretations may be limited. After Dark: Desire & Chemistry uses Symbolon only and does not need birth details for its analysis.'],
  ['What do I receive?', 'Your reading is delivered by email. Quick-Check is a one-card email reading; the other readings are PDF reports. Each service lists its format and delivery window. All prices are in US dollars.'],
  ['What do I need for an After Dark reading?', 'These readings are for adults 18+ only, including anyone discussed in the reading. After booking, I confirm adulthood and ask your personal questions by email. Cosmic Chemistry also uses birth date, time and place; partner information is optional and should only be shared with permission. Synastry is included when sufficient birth information is available. Unknown times limit house and some Moon interpretations.'],
  ['Is the reading personal?', 'Yes. I personally pull your cards, analyze your chart with professional software (Astro.com and TimePassages), and write your report around your questions. AI is used only as a research assistant, never as the reader.'],
  ['I have had a reading before. What should I choose next?', 'Choose Month Ahead for a fresh look at the coming month, Deep Dive for a major decision, or a topic-specific reading for a new question. When Charlotte follows up by email, mention your earlier reading and what has changed. You do not need to buy a larger reading each time.'],
  ['Is Month Ahead a subscription?', 'No. Month Ahead is a one-time $45 reading for returning clients. Book it when you want guidance for a new month; it does not renew automatically.'],
  ['Can I ask follow-up questions?', 'Yes. If you want to clarify a reading you have already received, email Charlotte. Follow-up questions are $11 each. For a new situation or a fresh reading, choose the relevant service.'],
];

function Symbol({ kind = 'star' }) {
  return <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden="true">
    {kind === 'love' ? <><path d="M40 60S14 44 14 28c0-17 23-17 26-3 3-14 26-14 26 3 0 16-26 32-26 32Z"/><path d="M40 12v-5M9 40H3m74 0h-6M40 73v-6"/><path d="m24 50 16-33 16 33M20 38h40" opacity=".4"/></> : kind === 'monthly' ? <><path d="M55 14a27 27 0 1 0 11 42A29 29 0 0 1 55 14Z"/><path d="m57 31 3-9 3 9 9 3-9 3-3 9-3-9-9-3Z"/></> : kind === 'career' ? <><circle cx="40" cy="36" r="25"/><ellipse cx="40" cy="36" rx="12" ry="25"/><path d="M16 36h48M20 22h40M20 50h40M40 61v11M25 73h30M9 12l63 48"/></> : <><path d="m40 5 7 25 24-16-15 25 19 4-23 7 13 22-25-15-7 20-5-24L6 65l15-25L5 33l25-4Z"/><circle cx="40" cy="40" r="12"/><path d="m40 19 0 42M19 40h42"/></>}
  </svg>;
}

export function ProductCard({ product }) {
  const cardRef = useReadingView(product);
  const format = product.pages.replace(/(\d+)pg/, '$1-page');
  return <article className={`product-card ${product.adult ? 'adult-card' : ''}`} id={product.id} ref={cardRef}>
    <div className="product-topline"><span>{product.adult ? 'Private · 18+' : product.bestFor || product.cards}</span>{product.id === 'souls-blueprint' && <span className="badge">Client favourite</span>}</div>
    <div className="product-heading"><h3>{product.name.replace('After Dark: ', '')}</h3><p className="price">${product.price}<span>USD</span></p></div>
    {product.subtitle && <p className="product-subtitle">{product.subtitle}</p>}
    <p className="product-description">{product.desc}</p>
    <p className="product-method">{product.cards}</p>
    {product.id === 'month-ahead' && <p className="returning-note">For returning clients · One-time purchase</p>}
    <div className="product-delivery"><span>{format}</span><span>{product.time === '24hr' ? 'Within 24 hours' : `Within ${product.time}`}</span></div>
    {product.details && <details className="product-details"><summary>What’s included <span aria-hidden="true">+</span></summary><ul>{product.details.map(d => <li key={d}>{d}</li>)}</ul></details>}
    <BookingLink product={product} className="reading-link" />
  </article>;
}

export default function TarotMilkyTeaShop({ buildTime }) {
  const [activeConcern, setActiveConcern] = useState('all');
  const [audience, setAudience] = useState('first');
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const journeyRef = useRef(null);
  const rootRef = useRef(null);
  const motionOff = paused || reduced;
  useEffect(() => {
    const syncJourney = () => {
      if (window.location.hash === '#returning') { setAudience('returning'); setActiveConcern('all'); }
    };
    syncJourney();
    window.addEventListener('hashchange', syncJourney);
    return () => window.removeEventListener('hashchange', syncJourney);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 60);
      const el = journeyRef.current;
      if (el) {
        const range = Math.max(1, el.offsetHeight - window.innerHeight);
        const p = motionOff ? 0 : Math.max(0, Math.min(1, -el.getBoundingClientRect().top / range));
        el.style.setProperty('--journey', p.toFixed(4));
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [motionOff]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    rootRef.current.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = e => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);
  const regular = allProducts.filter(p => !p.adult && (activeConcern === 'all' || p.tags.includes(activeConcern)));
  const featured = audience === 'returning' ? ['month-ahead', 'deep-dive', 'compatibility'] : ['quick-check', 'cosmic-clarity', 'souls-blueprint'];
  const visible = activeConcern === 'all' && audience !== 'all' ? featured.map(id => regular.find(p => p.id === id)).filter(Boolean) : regular;
  const showAdult = activeConcern === 'all' || activeConcern === 'love';
  const yearAhead = allProducts.find(p => p.id === 'year-ahead-2027');
  const [now, setNow] = useState(buildTime);
  useEffect(() => { setNow(Date.now()); }, []);
  const yearAheadBonusActive = now <= Date.parse('2026-12-16T04:59:59.999Z');
  const yearAheadRef = useReadingView(yearAhead);
  function chooseConcern(id) { setActiveConcern(id); setAudience('all'); }
  function chooseAudience(value) { setAudience(value); setActiveConcern('all'); }


  return <div className={`site ${motionOff ? 'motion-off' : ''}`} ref={rootRef}>
    <a className="skip-link" href="#readings">Skip to readings</a>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="wordmark" href="#home" aria-label="Tarot Milky Tea home">tarot milky tea<span className="wordmark-star" aria-hidden="true">✧</span></a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} id="main-navigation" aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
        <a href="/readings/2027-year-ahead/">2027 Year Ahead</a><a href="#readings" onClick={() => chooseAudience('first')}>First reading</a><a href="#returning" onClick={() => chooseAudience('returning')}>Returning clients</a><a href="/about-charlotte/">Meet Charlotte</a><a href="#journals">Journals</a><a href="#faq">FAQ</a><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
      </nav>
      <div className="header-actions"><button className="motion-button" onClick={() => setPaused(!paused)} aria-label={motionOff ? 'Resume decorative motion' : 'Pause decorative motion'} aria-pressed={motionOff} disabled={reduced} title={reduced ? 'Reduced motion follows your device setting' : 'Toggle decorative motion'}>{motionOff ? '▷' : 'Ⅱ'}</button><BookingLink className="nav-book">Book a reading <Arrow /></BookingLink><button className="menu-button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button></div>
    </header>

    <main>
      <section className="journey" id="home" ref={journeyRef} aria-labelledby="hero-title" data-analytics-section="home">
        <div className="hero-stage">
          <picture><source media="(max-width: 760px)" srcSet="/images/coquette-tea-mobile.webp"/><img className="hero-art" src="/images/coquette-tea.webp" width="1536" height="1024" fetchPriority="high" alt="Blue floral porcelain filled with milk tea, a satin bow, pearls and tarot cards beside blue roses in a sunlit tea room." /></picture>
          <div className="hero-wash" aria-hidden="true" />
          <div className="hero-copy"><p className="eyebrow">Tarot Milky Tea</p><h1 id="hero-title">Personal tarot &amp;<br/>astrology readings,<br/><em>written for your story.</em></h1><p className="hero-description">A question about love, a crossroads, or the year ahead.<br/>Explore it with Charlotte, delivered to your inbox.</p><p className="hero-facts">Readings from $9 · Email &amp; PDF options</p></div>
          <div className="hero-invitation"><a href="#readings" className="button" onClick={() => chooseAudience('first')}>Find my reading <Arrow /></a><a className="sample-link" href="/sample-readings/">See a sample reading</a><a href="#returning" className="hero-return-link" onClick={() => chooseAudience('returning')}>Already had a reading? Welcome back.</a><span>Settle in. Scroll a little.</span></div>
          <p className="journey-whisper" aria-hidden="true">A quiet moment.<br/><em>A little clarity.</em></p>
          <div className="scene-caption" aria-hidden="true"><span>The tea room</span></div>
        </div>
      </section>

      <ReadingPaths />

      <section className="welcome section-pad" id="welcome" data-reveal data-analytics-section="welcome">
        <Ribbon/>
        <p className="eyebrow">01 — Make yourself at home</p>
        <h2>You don’t have to have<br/><em>it all figured out.</em></h2>
        <p>A question about love. A crossroads. A feeling you can’t quite name.<br className="desktop-break"/> Bring it here. Together, we’ll make a little room for perspective.</p>
        <div className="welcome-signature">a cup of comfort, a little cosmic perspective</div>
      </section>

      <section className="year-ahead-section section-pad" id="year-ahead" aria-labelledby="year-ahead-title" data-analytics-section="year-ahead">
        <div className="year-ahead-copy"><p className="eyebrow">A new year, room for your story</p><h2 id="year-ahead-title">Your 2027,<br/><em>one month at a time.</em></h2><p>You may not need another resolution.<br/>You may need a little room to see what comes next.</p><p><strong>2027 Year Ahead: Your Cosmic Map</strong> brings together twelve months of personal transit timing, monthly key dates, and a twelve-card monthly spread.</p><p><a className="text-link" href="/readings/2027-year-ahead/">Explore the full 2027 reading <Arrow /></a></p><p className="year-ahead-focus">Choose your focus: <strong>Love · Career · Overall</strong></p><p className="small-note">Tell me your focus in the form’s question field, or when I email to confirm your details.</p></div>
        <div className="year-ahead-offer" ref={yearAheadRef}><p className="year-ahead-year" aria-hidden="true">2027</p><div className="product-heading"><h3>Your Cosmic Map</h3><p className="price">$99<span>USD</span></p></div><ul><li>12 months of personal transits</li><li>Month-by-month key dates</li><li>12 tarot cards, one for each month</li></ul><p>Delivered as a PDF within <strong>10 days</strong> after payment is confirmed.</p>{yearAheadBonusActive && <p className="year-ahead-bonus">Request by December 15, 2026, 11:59 p.m. ET, and your reading also comes with a feelings-journal PDF and a one-page 2027 key dates calendar.</p>}<BookingLink product={yearAhead}>Request my 2027 Cosmic Map <Arrow/></BookingLink><p className="small-note">15 Year Ahead bookings per month.<br/>Booking closes January 31, 2027.</p><p className="year-ahead-compare">Deep Dive ($85) explores three months in depth.<br/>Year Ahead ($99) maps the full twelve months.</p></div>
      </section>

      <section className="readings-section section-pad" id="readings" aria-labelledby="readings-title" data-analytics-section="readings">
        <div className="section-intro" data-reveal><p className="eyebrow">02 — What’s on your heart?</p><h2 id="readings-title">A reading for<br/><em>your chapter.</em></h2><p>A first question, a deeper understanding, or a new chapter.<br/>Find the reading that meets you where you are.</p></div>
        <div className="audience-choices" id="returning" aria-label="Choose your reading journey">{[['first','Your first reading','Start with a question or explore your direction.'],['returning','Welcome back','A new month, a changed situation, a fresh question.']].map(([value,title,description]) => <button key={value} aria-pressed={audience === value} aria-controls="reading-results" onClick={() => chooseAudience(value)}><i className="selection-state" aria-hidden="true">{audience === value ? "✓ Selected" : ""}</i><span>{title}</span><small>{description}</small></button>)}</div>
        <div className="concern-grid" aria-label="Filter readings by topic">{concerns.map(c => <button key={c.id} aria-pressed={activeConcern === c.id} aria-controls="reading-results" onClick={() => chooseConcern(c.id)}><i className="selection-state" aria-hidden="true">{activeConcern === c.id ? "✓ Selected" : ""}</i><Symbol kind={c.id}/><span>{c.label.replace('Life purpose & direction','Life & purpose')}</span><small>{c.sub}</small></button>)}</div>
        <div className="catalog-heading"><div className="catalog-links"><button className={`all-readings ${audience === 'all' && activeConcern === 'all' ? 'selected' : ''}`} aria-pressed={audience === 'all' && activeConcern === 'all'} onClick={() => chooseAudience('all')}>All readings <span aria-hidden="true">{audience === "all" && activeConcern === "all" ? "✓" : "↗"}</span></button>{showAdult && <a href="#after-dark-readings" className="after-dark-jump">After Dark · 18+ <span aria-hidden="true">↓</span></a>}</div><p role="status">{audience === 'first' ? 'Three ways to begin' : audience === 'returning' ? 'For your next chapter' : `${regular.length + (showAdult ? 2 : 0)} readings for you${showAdult ? ' · including After Dark below' : ''}`}</p></div>
        <div className="journey-guidance" aria-live="polite">{audience === 'returning' ? <><h3>You don’t have to start over.</h3><p>Choose Month Ahead for the coming month, Deep Dive for a major decision, or Compatibility for a relationship question. In your follow-up email with Charlotte, share your previous reading and what has changed.</p></> : audience === 'first' ? <><h3>Choose the depth your question needs.</h3><p>Try one focused question with Quick-Check, explore a crossroads with Cosmic Clarity, or look at your wider sense of purpose with Soul’s Blueprint.</p></> : <p>Choose by the question you want to explore. Each reading lists its format, price and delivery time.</p>}</div>
        <div className="product-grid" id="reading-results">{visible.map(p => <ProductCard key={p.id} product={p}/>)}</div>
        <p className="catalog-static-link"><a className="text-link" href="/readings/">Compare every reading, price and delivery time <Arrow /></a></p>
        <button className="view-all" aria-pressed={audience === "all" && activeConcern === "all"} aria-controls="reading-results" onClick={() => chooseAudience("all")}>Explore all {allProducts.length} readings <span aria-hidden="true">{audience === "all" && activeConcern === "all" ? "✓" : "↓"}</span></button>
        {audience === 'returning' && <div className="followup-guidance"><div><h3>A small follow-up?</h3><p>If you want to clarify your previous reading, follow-up questions are $11 each. A new reading is there when your question or situation has changed.</p></div><a href="mailto:tarotmilkytea@gmail.com" className="text-link">Email Charlotte <Arrow/></a></div>}
        <p className="delivery-note">All prices in USD. Delivery windows begin after confirmed payment. Your reading arrives by email.</p>

      </section>



      <SamplePreview />
      <section className="testimonials-section section-pad" aria-labelledby="testimonials-title" data-reveal data-analytics-section="app-5"><p className="eyebrow">Words from the other side of the table</p><h2 id="testimonials-title">A little more <em>clarity.</em></h2><div className="testimonials-grid">{testimonials.map(t => <figure key={t.name}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{t.text}</blockquote><figcaption>{t.name}<span>{t.type}</span></figcaption></figure>)}</div></section>

      <section className="about-section section-pad" id="about" data-reveal data-analytics-section="about"><div className="about-card" aria-hidden="true"><Ribbon/><Symbol/><span>The reader</span><em>Charlotte</em><div className="about-card-lines">The stars · the cards<br/>your story</div></div><div className="about-copy"><p className="eyebrow">03 — Your reader, Charlotte</p><h2>A real person.<br/><em>Room for your story.</em></h2><p>Tarot Milky Tea is Charlotte’s home for personal tarot, astrology and Symbolon readings, delivered by email.</p><p>I help people at life’s crossroads through astrology, tarot and Symbolon — bringing a little perspective to the questions that stay with you.</p><p>I personally pull your cards, explore your birth chart with professional software, and write your reading around your story. A thoughtful exchange, from one person to another.</p><p><a className="text-link" href="/about-charlotte/">Meet Charlotte and Tarot Milky Tea <Arrow/></a></p><p><a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="me noopener noreferrer">Instagram · @tarot.milkytea <Arrow/></a></p><a className="text-link" href="https://medium.com/@tarotmilkytea" target="_blank" rel="noopener noreferrer">Read my stories on Medium <Arrow/></a></div></section>




      <section className="booking-section section-pad" id="how-it-works" data-reveal data-analytics-section="how-it-works">
        <p className="eyebrow">04 — From your question to your inbox</p><h2>Simple, personal,<br/><em>at your pace.</em></h2>
        <div className="booking-steps"><div><span>01</span><h3>Choose your reading</h3><p>Find the reading that feels right and send your request through the Google Form.</p></div><div><span>02</span><h3>A note from Charlotte</h3><p>I’ll email your PayPal link and the personal questions or birth details needed for your reading.</p></div><div><span>03</span><h3>A little clarity, delivered</h3><p>After payment is confirmed, I prepare your reading and send it to your inbox within its listed delivery window.</p></div></div>
        <BookingLink className="button">Send a reading request <Arrow/></BookingLink><p className="small-note">No payment is taken in the booking form.</p>
      </section>



      {showAdult && <section id="after-dark-readings" className="after-dark-section section-pad" aria-labelledby="after-dark-title" data-analytics-section="after-dark-readings">
        <div className="after-dark-intro" data-reveal><div className="after-dark-photo"><img src="/images/after-dark.webp" width="1122" height="1402" loading="lazy" alt="Blue roses, candlelight, milk tea and a fan of tarot cards."/><span>The quieter questions</span></div><div className="after-dark-copy"><p className="eyebrow">The After Dark collection · 18+</p><h2 id="after-dark-title">A softer space<br/>for <em>desire.</em></h2><p>For the chemistry you feel, the attachment you’re untangling, and the intimacy you hope for.</p><p>Two private Symbolon readings to explore your questions with curiosity and care.</p><a className="text-link" href="#after-dark-options">Find your After Dark reading <span aria-hidden="true">↓</span></a></div></div>
        <div className="product-grid adult-grid" id="after-dark-options">{allProducts.filter(p => p.adult).map(p => <ProductCard key={p.id} product={p}/>)}</div>
        <div className="adult-notes"><p>For adults 18+ only, including anyone discussed. Symbolic readings cannot verify another person’s private thoughts, sexual preferences, consent or future actions.</p><p>Charlotte follows up by email with your PayPal link, age confirmation and personal questions. Cosmic Chemistry also uses your birth date, time (or “unknown”) and place. Partner details are optional and should only be shared with permission.</p></div>
      </section>}



      <section className="faq-section section-pad" id="faq" data-analytics-section="faq"><div><p className="eyebrow">Before you settle in</p><h2>A few things<br/><em>you might wonder.</em></h2><p>Something else on your mind?<br/><a href="mailto:tarotmilkytea@gmail.com">Email Charlotte <Arrow/></a></p></div><div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>

      <section className="closing section-pad" data-reveal data-analytics-section="app-10"><Ribbon/><p className="eyebrow">There’s a seat for you here</p><h2>Let’s begin<br/><em>with your story.</em></h2><BookingLink className="button">Book your reading <Arrow/></BookingLink><div className="closing-paths"><a href="#readings" onClick={() => chooseAudience('first')}>New here? Find your first reading.</a><a href="#returning" onClick={() => chooseAudience('returning')}>Returning? Find your next chapter.</a></div></section>
        <aside className="restree-feature" id="restree" aria-labelledby="restree-heading">
          <div className="restree-collage">
            <p className="restree-small-note" aria-hidden="true">little moments,<br/><em>worth keeping.</em><span>♡</span></p>
            <figure className="restree-tea-photo" aria-hidden="true"><img src="/images/coquette-tea-mobile.webp" alt="" width="1024" height="1536" loading="lazy"/><figcaption>a moment for yourself</figcaption></figure>
            <figure className="restree-stree-photo"><div className="restree-photo-mat"><img src="/images/stree-tea-room.webp" alt="Stree imagined as a soft little star doll in a sunlit tea room" width="1122" height="1402" loading="lazy"/></div><figcaption>Meet Stree.<span>Your little letter-writing friend.</span></figcaption></figure>
            <p className="restree-blue-note" aria-hidden="true">your story<br/>belongs<br/><em>somewhere.</em><span>♡</span></p>
            <span className="restree-keepsake" aria-hidden="true">a letter, just for you</span>
          </div>
          <div className="restree-letter-wrap"><div className="restree-copy"><p className="eyebrow">Between readings</p><p className="restree-app-name">ReStree <span>The journal that writes back</span></p><h3 id="restree-heading">Charlotte reads your big questions.<br/><em>Stree listens every day.</em></h3><p>ReStree is a small journal that writes you back. Write a few lines about your day. Stree, my companion from the stars, replies with a warm letter that remembers your story and reads it through your birth chart.</p><p className="restree-pricing"><strong>First 7 days free · No card needed</strong></p><div className="restree-store-buttons"><a className="button" href="https://apps.apple.com/us/app/id6804592170?utm_source=tarotmilkytea&amp;utm_medium=site&amp;utm_campaign=crosspromo" target="_blank" rel="noopener noreferrer">App Store</a><a className="button" href="https://play.google.com/store/apps/details?id=com.restree.app&amp;referrer=utm_source%3Dtarotmilkytea%26utm_medium%3Dsite%26utm_campaign%3Dcrosspromo" target="_blank" rel="noopener noreferrer">Google Play</a></div><p><a className="text-link" href="https://getrestree.com/?utm_source=tarotmilkytea&amp;utm_medium=site&amp;utm_campaign=crosspromo" target="_blank" rel="noopener noreferrer">Meet Stree in ReStree</a></p></div></div>
          <span className="restree-pearl pearl-one" aria-hidden="true"/><span className="restree-pearl pearl-two" aria-hidden="true"/><span className="restree-pearl pearl-three" aria-hidden="true"/>
        </aside>
      <JournalsSection />
    </main>
    <footer><a href="#home" className="wordmark">tarot milky tea</a><div><a href="https://medium.com/@tarotmilkytea" target="_blank" rel="noopener noreferrer">Medium <Arrow/></a><a href="https://www.threads.com/@tarot.milkytea" target="_blank" rel="noopener noreferrer">Threads <Arrow/></a><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram · @tarot.milkytea <Arrow/></a><a href="https://getrestree.com/?utm_source=tarotmilkytea&amp;utm_medium=site&amp;utm_campaign=crosspromo" target="_blank" rel="noopener noreferrer">ReStree</a><a href="mailto:tarotmilkytea@gmail.com">Email <Arrow/></a></div><p>© {new Date(buildTime).getUTCFullYear()} Tarot Milky Tea by Charlotte</p><small>Readings are for entertainment and spiritual guidance. Not a substitute for professional advice.</small></footer>
  </div>;
}
