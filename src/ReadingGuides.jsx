export const readingFAQs = {
  love: [
    ['Can I book a reading while we are in no contact?', 'Yes. Describe how long communication has stopped, what happened before it, and what you want to understand. A reading can explore the relationship pattern and your next choice. It cannot confirm a future message or replace a boundary the other person has set.'],
    ['Which reading fits mixed signals or a situationship?', 'What’s On Their Mind is a $35 Symbolon 3+1-card reading focused on relationship dynamics. Cosmic Clarity is $49 and combines five tarot cards with your full birth chart. Choose the first for one connection, or the second when you want to explore a wider pattern through both methods.'],
    ['Are these readings delivered by email or on a call?', 'Both relationship options are written PDFs delivered by email. The $35 Symbolon reading arrives within 3 days after confirmed payment; the $49 Cosmic Clarity reading arrives within 5 days. No live appointment is needed.'],
    ['Can I see a love reading example before I request?', 'Yes. The Sample Readings page includes original pages from a past relationship commission with identifying details removed. That past commission included extra astrology and timing; the current $35 option is Symbolon-only.'],
  ],
  email: [
    ['How does a personal email tarot reading work?', 'Choose the reading that fits your question, send the prefilled request form, then look for Charlotte’s payment email. She personally draws the cards and writes your reading. Quick-Check arrives as an email answer; the larger options arrive as PDFs. Delivery begins after payment is confirmed.'],
    ['How much does an email tarot reading cost?', 'Quick-Check is $9 for one yes/no question and one card. Quick Cosmic Glimpse is $25 for three cards and a brief chart snapshot. Cosmic Clarity is $49 for five tarot cards and your full birth chart. All prices are in USD.'],
    ['What is the difference between an email reading and a live reading?', 'A written reading lets you send your question without arranging an appointment and keep the answer to reread. You do not ask questions in real time during the session. If you need clarification after receiving it, a follow-up question is $11.'],
    ['What should I include in my tarot question?', 'Share one situation, the decision or pattern you want to understand, and a little relevant context. A short paragraph is enough to start. Avoid sending private messages or identifying details about someone else when a simple summary will do.'],
  ],
  year: [
    ['What is the difference between a year ahead tarot spread and this reading?', 'A year ahead spread is the layout of the cards. This service includes Charlotte’s written interpretation of twelve monthly cards alongside your personal astrological transits and key dates. You receive the combined reading as a PDF.'],
    ['Can my 2027 reading focus on love or career?', 'Yes. Choose Love, Career or Overall in the form’s question field or your follow-up email. Love can focus on relationship patterns and connection; Career can focus on work themes and decisions. Overall gives you a wider view.'],
    ['Is there a complete 2027 reading sample?', 'The sample page shows selected pages from real past readings, including longer astrology-and-card reports. These demonstrate Charlotte’s writing and report structure, but they are not a complete 2027 Year Ahead report.'],
  ],
};

export function RelationshipGuide() {
  return <section className="detail-section" data-analytics-section="relationship-questions">
    <p className="eyebrow">Find the question underneath the uncertainty</p>
    <h2>No contact, mixed signals, or a relationship crossroads?</h2>
    <div className="report-example-grid">
      <article className="sample-paper report-example"><h3>When you are in no contact</h3><p>“Will they reach out?” may be the question keeping you awake. For a personal no-contact reading, include what changed between you and what decision you are facing now.</p><p>A useful starting question is: “What do I need to understand about this silence before deciding whether to reach out or move on?” That gives the reading room to address your situation and your choices.</p></article>
      <article className="sample-paper report-example"><h3>When the signals keep changing</h3><p>A warm conversation followed by distance can leave you trying to interpret every small gesture. For a situationship or mixed-signals reading, describe the repeated pattern instead of one isolated message.</p><p>You could ask: “What keeps this connection moving between closeness and distance, and what do I need before investing more in it?”</p></article>
    </div>
    <p className="guide-note">If your question is “How do they feel about me?” or “What are their intentions?”, bring it in your own words. Charlotte reads the cards as symbolic perspective on the connection. Another person’s feelings and intentions still need to be understood through their words and actions.</p>
    <div className="detail-links"><a className="text-link" href="#relationship-options">Compare the two relationship readings ↑</a><a className="text-link" href="/sample-readings/#original-pages">See the writing in a real past reading ↗</a></div>
  </section>;
}

export function EmailGuide() {
  return <section className="detail-section" data-analytics-section="email-question-guide">
    <p className="eyebrow">Before you send your request</p><h2>What to ask in an email tarot reading</h2>
    <p>You do not need a polished question. Tell Charlotte what is happening, what you are torn between, and which part you want the reading to focus on. Keep a one-question reading to one situation so the answer has room to be specific.</p>
    <div className="report-example-grid">
      <article className="sample-paper report-example"><h3>For one yes/no question</h3><p>Quick-Check keeps things short: one question, one card and an email answer. For example, “Would reaching out about this opportunity be a useful next step for me?”</p><p>If you want to understand several influences or explore both paths in detail, choose a fuller PDF reading.</p></article>
      <article className="sample-paper report-example"><h3>For a written PDF reading</h3><p>Give the spread one clear thread: “I am choosing between staying in this role and applying elsewhere. What should I understand about the pattern I keep repeating at work?”</p><p>For a relationship question, <a href="/readings/love-relationships/">compare the dedicated love and Symbolon readings</a>. For twelve months of chart timing and cards, <a href="/readings/2027-year-ahead/">see the 2027 Year Ahead reading</a>.</p></article>
    </div>
    <p className="guide-note">Unsure what a written tarot reading looks like? <a href="/sample-readings/#original-pages">Open the real PDF excerpts</a> to see the structure and tone before choosing your service.</p>
  </section>;
}

export function YearAheadGuide() {
  return <section className="detail-section" data-analytics-section="year-ahead-spread">
    <p className="eyebrow">A twelve-month reading you can return to</p><h2>What is a year ahead tarot spread?</h2>
    <p>A year ahead tarot spread gives each month its own card. In Your Cosmic Map, Charlotte reads those twelve cards alongside your personal astrological transits and monthly key dates. The PDF brings the two methods together around the focus you choose.</p>
    <div className="report-example-grid">
      <article className="sample-paper report-example"><h3>Choose one thread for 2027</h3><p><strong>Love:</strong> the relationship patterns and connections you want to understand.</p><p><strong>Career:</strong> work themes and decisions you want to approach with more perspective.</p><p><strong>Overall:</strong> a broader look at your year, without centering every month on one area.</p></article>
      <article className="sample-paper report-example"><h3>Make it useful month by month</h3><p>Keep the PDF somewhere easy to find. At the start of a month, reread that month’s card and dates. At the end, note what actually happened and what changed in your understanding.</p><p>Try these journal questions: “What feels relevant now?” “Which choice is mine to make?” “What do I want to carry into next month?”</p></article>
    </div>
    <div className="detail-links"><a className="text-link" href="/sample-readings/">See examples of Charlotte’s written reports ↗</a><a className="text-link" href="/readings/email-tarot/">Need one question answered instead? ↗</a></div>
  </section>;
}
