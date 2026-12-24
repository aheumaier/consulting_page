const measurementId = 'G-H0F0RN52HL';
const key = 'hv-statistics-v1';
const lifetime = 180 * 24 * 60 * 60;
const liveHosts = ['heumaier-interim.de', 'heumaier-consulting.de', 'heumaierventures.com'];
const sections = ['growth_view', 'product_strategy_view', 'ai_products_view', 'buy_and_build_view',
  'engineering_leadership_view', 'experience_view', 'seven_education_view', 'valsoft_view',
  'myneva_view', 'microsoft_view', 'nordcloud_view'] as const;
type SiteEvent = typeof sections[number] | 'page_view' | 'contact_form_open' | 'contact_form_success'
  | 'email_click' | 'linkedin_click';
type Choice = 'yes' | 'no';
type Decision = { choice: Choice; until: number };
type AnalyticsWindow = Window & { dataLayer: IArguments[] };

let emit: ((event: SiteEvent) => void) | undefined;

export function track(event: SiteEvent) {
  emit?.(event);
}

export function readChoice(): Decision | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && ['yes', 'no'].includes(saved.choice) && Number.isFinite(saved.until)
      && saved.until > Date.now() && saved.until <= Date.now() + lifetime * 1000) return saved;
    localStorage.removeItem(key);
  } catch { /* Without storage the choice applies to this page only. */ }
  return null;
}

export function saveChoice(choice: Choice): Decision {
  const decision = { choice, until: Date.now() + lifetime * 1000 };
  try { localStorage.setItem(key, JSON.stringify(decision)); } catch { /* Storage may be disabled. */ }
  return decision;
}

function eraseCookies() {
  const names = document.cookie.split(';').map(part => part.trim().split('=')[0]);
  for (const name of names) {
    if (name !== '_ga' && name !== '_ga_' + measurementId.slice(2)) continue;
    for (const scope of ['', '; Domain=' + location.hostname]) {
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax' + scope;
    }
  }
}

function pageInfo() {
  const url = new URL(location.pathname, location.origin);
  const allowed: Record<string, string[]> = {
    utm_source: ['google', 'linkedin', 'newsletter', 'event', 'email', 'partner'],
    utm_medium: ['social', 'organic', 'email', 'referral', 'qr'],
    utm_campaign: ['business_profile', 'profil', 'growth', 'product_strategy', 'ai_products', 'buy_and_build', 'engineering'],
  };
  const query = new URLSearchParams(location.search);
  for (const [name, values] of Object.entries(allowed)) {
    const value = query.get(name);
    if (value && values.includes(value)) url.searchParams.set(name, value);
  }
  const ref = document.referrer ? new URL(document.referrer) : null;
  const source = ref && /(^|\.)(linkedin\.com|lnkd\.in|google\.(com|de)|bing\.com|duckduckgo\.com)$/.test(ref.hostname);
  return { page_location: url.href, page_title: document.title, page_referrer: source ? ref.origin + '/' : '' };
}

// Only count continuous foreground exposure, once per topic per page load.
function watchSections() {
  if (!('IntersectionObserver' in window)) return () => {};
  const visible = new Set<Element>();
  const timers = new Map<Element, number>();
  function update(element: Element) {
    window.clearTimeout(timers.get(element));
    timers.delete(element);
    if (document.hidden || !visible.has(element)) return;
    timers.set(element, window.setTimeout(() => {
      if (!document.hidden && visible.has(element)) {
        const event = sections.find(name => name === element.getAttribute('data-view'));
        if (event) track(event);
        observer.unobserve(element);
        visible.delete(element);
        timers.delete(element);
      }
    }, 3000));
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.5) visible.add(entry.target);
      else visible.delete(entry.target);
      update(entry.target);
    }
  }, { threshold: 0.5 });
  const visibility = () => visible.forEach(update);
  document.addEventListener('visibilitychange', visibility);
  document.querySelectorAll('[data-view]').forEach(element => observer.observe(element));
  return () => {
    document.removeEventListener('visibilitychange', visibility);
    observer.disconnect();
    timers.forEach(id => window.clearTimeout(id));
  };
}

export function startMeasurement() {
  if (!liveHosts.includes(location.hostname) || !['/', '/kontakt/', '/kontakt'].includes(location.pathname)) return;
  // Give the tag a separate document with no form fields or links to auto-capture.
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'Statistik';
  frame.referrerPolicy = 'no-referrer';
  frame.src = '/statistik.html';
  const page = pageInfo();
  const queue: IArguments[] = [];
  function gtag(...args: unknown[]) {
    // The gtag API requires the native arguments object in the queue.
    // eslint-disable-next-line prefer-rest-params
    if (args.length) queue.push(arguments);
  }
  gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', measurementId, {
    ...page, send_page_view: false, cookie_domain: 'none', cookie_expires: lifetime, cookie_update: false,
    allow_google_signals: false, allow_ad_personalization_signals: false, allow_enhanced_conversions: false,
  });
  frame.onload = () => {
    const target = frame.contentWindow as AnalyticsWindow | null;
    if (!target || !frame.isConnected) return;
    target.dataLayer = queue;
    const tag = target.document.createElement('script');
    tag.referrerPolicy = 'no-referrer';
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    target.document.head.append(tag);
  };
  document.body.append(frame);
  emit = event => gtag('event', event, { ...page, send_to: measurementId });
  track('page_view');
  if (location.pathname.startsWith('/kontakt')) track('contact_form_open');

  const stopWatching = watchSections();
  const click = (event: MouseEvent) => {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (link?.protocol === 'mailto:') track('email_click');
    if (link?.hostname === 'www.linkedin.com') track('linkedin_click');
  };
  document.addEventListener('click', click, true);
  return () => {
    emit = undefined;
    stopWatching();
    document.removeEventListener('click', click, true);
    frame.onload = null;
    if (frame.contentWindow) Reflect.set(frame.contentWindow, 'ga-disable-' + measurementId, true);
    frame.remove();
  };
}

export function observeChoice(change: (decision: Decision | null) => void) {
  const sync = () => change(readChoice());
  const storage = (e: StorageEvent) => { if (!e.key || e.key === key) sync(); };
  const restored = (e: PageTransitionEvent) => { if (e.persisted) sync(); };
  window.addEventListener('storage', storage);
  window.addEventListener('pageshow', restored);
  sync();
  return () => {
    window.removeEventListener('storage', storage);
    window.removeEventListener('pageshow', restored);
  };
}

export function applyChoice(decision: Decision | null, expire: () => void) {
  if (decision?.choice !== 'yes') eraseCookies();
  if (!decision) return;
  const stop = decision.choice === 'yes' ? startMeasurement() : undefined;
  // Browser timers have a signed 32-bit limit.
  const check = () => { if (Date.now() >= decision.until) expire(); };
  const timer = window.setInterval(check, 60_000);
  return () => {
    window.clearInterval(timer);
    stop?.();
  };
}
