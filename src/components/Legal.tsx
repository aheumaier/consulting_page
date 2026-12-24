import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

const email = 'info@heumaier-interim.de';
const frame = 'mx-auto w-[88%] max-w-[1250px]';
const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline';

export function LegalLinks() {
  return (
    <nav aria-label="Rechtliches" className="flex flex-wrap gap-x-6">
      <a className={link} href="/impressum/">Impressum</a>
      <a className={link} href="/datenschutz/">Datenschutz</a>
      <button id="statistics-settings" type="button" className={link} onClick={() => document.dispatchEvent(new Event('open-statistics'))}>Statistik</button>
    </nav>
  );
}

export function Company() {
  return (
    <address className="not-italic">
      <strong className="font-semibold text-[#111d36]">Heumaier Ventures UG (haftungsbeschränkt)</strong><br />
      Eppendorfer Weg 176<br />
      20253 Hamburg, Deutschland
    </address>
  );
}

export function Email() {
  return <a href={'mailto:' + email}>{email}</a>;
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f5] text-[#111d36]">
      <header className={frame + ' flex items-center justify-between border-b border-[#ced1d6] py-3 md:py-5'}>
        <a href="/" className="inline-flex min-h-11 min-w-11 items-center" aria-label="Andreas Heumaier – Startseite">
          <img src="/wave.svg" alt="" className="w-10 sm:w-[56px]" />
        </a>
        <a href="/" className={link + ' gap-2 text-sm font-medium sm:text-base'}><ArrowLeft size={17} aria-hidden /> Zur Startseite</a>
      </header>
      <main className={frame + ' flex-1 py-10 md:py-16'}>
        <h1 className="mb-9 font-serif text-[clamp(2.4rem,9vw,5.5rem)] leading-none tracking-[-.05em] md:mb-14">{title}</h1>
        <div className="divide-y divide-[#ced1d6] border-y border-[#ced1d6]">{children}</div>
      </main>
      <footer className="bg-[#111d36] text-slate-200">
        <div className={frame + ' flex flex-wrap items-center justify-between gap-3 py-7 text-sm'}>
          <a href="/" className={link}>Andreas Heumaier</a>
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 py-6 md:grid-cols-[26%_1fr] md:gap-6 md:py-8">
      <h2 className="text-xl font-semibold tracking-tight text-[#193fae] [hyphens:auto] xl:text-2xl">{title}</h2>
      <div className="min-w-0 max-w-[64ch] space-y-4 text-[17px] leading-relaxed text-[#354054] [overflow-wrap:anywhere] sm:text-lg sm:leading-relaxed [&_a]:text-[#193fae] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-[#111d36]">
        {children}
      </div>
    </section>
  );
}
