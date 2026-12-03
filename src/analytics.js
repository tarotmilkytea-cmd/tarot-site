export const MEASUREMENT_ID = 'G-PQYYEZXW40';

// GA4's base tag is managed in GTM-PC33L9KD, not configured again here.
export function sendAnalytics(event, parameters = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('event', event, { send_to: MEASUREMENT_ID, ...parameters });
}

export function startSectionTracking() {
  if (typeof document === 'undefined') return () => {};
  const viewed = new Set();
  const seconds = new Map();
  const engaged = new Set();
  let previous = performance.now();
  let previousSection = null;
  const tick = () => {
    const now = performance.now();
    // Never count background tabs or a suspended browser's elapsed time.
    const elapsed = Math.min((now - previous) / 1000, 1.5);
    previous = now;
    if (document.visibilityState !== 'visible' || !document.hasFocus()) {
      previousSection = null;
      return;
    }
    const elements = Array.from(document.querySelectorAll('main [data-analytics-section]'));
    const center = window.innerHeight / 2;
    const section = elements.find(el => {
      const bounds = el.getBoundingClientRect();
      return bounds.top <= center && bounds.bottom > center;
    });
    const id = section?.dataset.analyticsSection;
    if (!id) { previousSection = null; return; }
    if (!viewed.has(id)) {
      viewed.add(id);
      sendAnalytics('section_view', { section_id: id });
    }
    if (previousSection === id) seconds.set(id, (seconds.get(id) || 0) + elapsed);
    previousSection = id;
    if ((seconds.get(id) || 0) >= 10 && !engaged.has(id)) {
      engaged.add(id);
      sendAnalytics('section_engaged', { section_id: id, visible_seconds: 10 });
    }
  };
  const timer = window.setInterval(tick, 1000);
  const reset = () => { previous = performance.now(); previousSection = null; };
  document.addEventListener('visibilitychange', reset);
  window.addEventListener('blur', reset);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', reset);
    window.removeEventListener('blur', reset);
  };
}
