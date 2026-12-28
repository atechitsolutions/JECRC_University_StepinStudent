const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID;

if (measurementId && typeof window !== 'undefined') {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  document.addEventListener('click', event => {
    const target = event.target;
    const link = target instanceof Element ? target.closest('a[href]') : null;
    if (!link) return;
    if (link.href.startsWith('tel:')) trackEvent('call_click');
    if (link.href.includes('wa.me') || link.href.includes('whatsapp.com')) trackEvent('whatsapp_click');
  });
}

export function trackEvent(name, parameters = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, parameters);
  }
}
