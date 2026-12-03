import { useEffect, useRef } from 'react';
import { bookingUrl, trackReading } from './tracking.js';

export function BookingLink({ children = <>Request this reading <span aria-hidden="true">↗</span></>, className = 'button', product, onClick, ...props }) {
  return <a {...props} className={className} href={bookingUrl(product)} target="_blank" rel="noopener noreferrer"
    aria-label={product ? `Request ${product.name} for $${product.price} — opens Google Form` : undefined}
    onClick={event => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (product) trackReading('select_reading', product);
      trackReading('begin_request', product);
    }}>{children}</a>;
}

export function useReadingView(product) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        trackReading('view_reading', product);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [product]);
  return ref;
}
