import { sendAnalytics } from './analytics.js';
export const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSelJ-7i3LZ2wf1vKZ_6TmMQgqf8_xDccEDgW-a6mhQAo6Ukgw/viewform';

export function bookingUrl(product) {
  if (!product) return FORM_URL;
  if (!product.formChoice) throw new Error(`Missing form choice: ${product.id}`);
  return `${FORM_URL}?usp=pp_url&srd=true&entry.930116636=${encodeURIComponent(product.formChoice)}`;
}

const viewed = new Set();
const allowed = new Set(['view_reading', 'select_reading', 'begin_request']);
export function trackReading(event, product) {
  if (typeof window === 'undefined' || !allowed.has(event)) return;
  if (event === 'view_reading') {
    if (viewed.has(product.id)) return;
    viewed.add(product.id);
  }
  // Allowlisted fields only: never pass the question, email, birth data or URL query.
  window.dataLayer = window.dataLayer || [];
  const parameters = {
    service_id: product?.id || 'unselected',
    listed_price: product?.price ?? null,
    currency: 'USD',
  };
  window.dataLayer.push({ event, ...parameters });
  sendAnalytics(event, parameters);
}
