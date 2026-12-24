import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { LegalLinks } from '../components/Legal';
import { Waves } from '../components/Waves';

const email = 'info@heumaier-interim.de';
const linkedin = 'https://www.linkedin.com/in/andreasheumaier/';
const positions = [
  {
    company: 'Seven Education',
    event: 'seven_education_view',
    role: 'Group CTO',
    detail: 'Nach meinem Einstieg als Interim CTO übernahm ich langfristig die technologische Führung der europäischen Softwaregruppe. Als Group CTO gestalte ich die Technologie- und Akquisitionsstrategie.',
  },
  {
    company: 'Valsoft-Portfolio',
    event: 'valsoft_view',
    role: 'Interim CTO · Security Software',
    detail: 'Nach mehreren Übernahmen verantwortete ich die Integration und den operativen Turnaround. Ich richtete die Engineering-Teams an Produktlinien und Kundengruppen aus.',
  },
  {
    company: 'myneva',
    event: 'myneva_view',
    role: 'VP Engineering',
    detail: 'Meine Teams entwickelten Software für die soziale Pflege. Ich koordinierte Markteinführungen mit Produktmanagement und Vertrieb und baute einen Engineering-Standort in Portugal auf.',
  },
  {
    company: 'Microsoft',
    event: 'microsoft_view',
    role: 'Senior Software Engineering Lead',
    detail: 'Ich führte Engineering-Teams über mehrere Zeitzonen hinweg. Gemeinsam mit Unternehmenskunden entwickelten wir Cloud-Anwendungen.',
  },
  {
    company: 'Nordcloud',
    event: 'nordcloud_view',
    role: 'Field CTO, DACH',
    detail: 'Ich habe das Geschäft in der DACH-Region mit aufgebaut und unser internationales Engineering-Team erweitert.',
  },
];

const growth = [
  {
    title: 'Product Strategy',
    event: 'product_strategy_view',
    body: 'Ein Großauftrag kann einen Markt öffnen oder ein Team jahrelang an Sonderwünsche binden. Vor einer Investition will ich wissen, wer das Produkt als Nächstes kaufen würde.',
  },
  {
    title: 'AI Products & Innovation',
    event: 'ai_products_view',
    body: 'Mit Seven Assistant können Lehrkräfte Arbeitsblätter für unterschiedliche Lernniveaus erstellen. Bei Seven Education nutzen wir dafür bestehende Open-Source-Modelle. Das Fine-Tuning läuft auf unserer eigenen Infrastruktur.',
  },
  {
    title: 'Buy-and-Build',
    event: 'buy_and_build_view',
    body: 'Was gewinnen Kunden, wenn sie zwei Produkte gemeinsam nutzen? Im Valsoft-Portfolio habe ich geprüft, welche Sicherheitsprodukte sich ergänzen und für wen ein gemeinsames Angebot sinnvoll wäre.',
  },
  {
    title: 'Engineering Leadership',
    event: 'engineering_leadership_view',
    body: 'Wenn jeder neue Kunde mehr Handarbeit erfordert, wächst der Aufwand mit dem Umsatz. Dann entscheide ich, was wir automatisieren und wo persönliche Betreuung ihren Preis wert ist.',
  },
];

const frame = 'mx-auto w-[88%] max-w-[1250px]';
const section = frame + ' grid gap-6 py-10 md:py-16 md:grid-cols-[26%_1fr]';
const textLink = 'inline-flex min-h-11 items-center gap-1 font-medium hover:underline underline-offset-4';
const heading = 'font-serif text-[clamp(2.2rem,4.2vw,4rem)] leading-[1.06] tracking-[-.04em] text-balance [hyphens:auto]';
const prose = 'max-w-[61ch] text-[17px] sm:text-lg leading-relaxed sm:leading-relaxed text-[#354054]';
const contactLink = 'inline-flex min-h-11 items-center gap-2 underline underline-offset-8 hover:text-[#b8caff]';

export function Page() {
  return (
    <div id="profil" className="bg-[#faf9f5] text-[#111d36]">
      <a lang="en" href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:bg-white">Skip to content</a>
      <header className={frame + ' flex items-center justify-between border-b border-[#ced1d6] py-3 md:py-5'}>
        <a lang="en" href="#profil" className="inline-flex min-h-11 min-w-11 items-center" aria-label="Andreas Heumaier – Home">
          <img src="/wave.svg" alt="" className="w-10 sm:w-[56px]" />
        </a>
        <nav lang="en" aria-label="Main navigation" className="flex items-center gap-2 text-[13px] min-[370px]:gap-5 min-[370px]:text-sm font-medium sm:gap-10 sm:text-base">
          <a className={textLink} href="#entscheidung">Growth</a>
          <a className={textLink} href="#erfahrung">Experience</a>
          <a className="inline-flex min-h-11 items-center gap-1 border border-current rounded-full px-3 py-2 sm:px-5 hover:bg-[#111d36] hover:text-white" href="#kontakt">Contact <ArrowDown size={16} aria-hidden /></a>
        </nav>
      </header>
      <main id="inhalt">
        <section className="relative overflow-hidden">
          <Waves />
          <div className={frame + ' relative py-8 md:py-[clamp(2.5rem,3.8vw,4.5rem)]'}>
            <div className="md:w-[57%]">
              <h1 className="font-serif text-[clamp(3.5rem,16vw,6.5rem)] md:text-[clamp(5rem,7.6vw,7rem)] tracking-[-.06em] leading-[.9]">Andreas <br/>Heumaier</h1>
              <p lang="en" className="mt-5 text-[clamp(0.9rem,4.65vw,1.25rem)] md:text-[clamp(1rem,1.37vw,1.25rem)] leading-snug tracking-tight text-[#193fae]">
                <strong className="font-semibold">Technology Executive</strong> <span className="font-light">|</span> Software Strategy, <span className="inline-block">Transformation &amp; Value Creation</span>
              </p>
              <p className="mt-3 text-base lg:text-lg text-[#25324a]">
                <strong className="font-semibold">Group CTO bei Seven Education</strong> und Gründer von Heumaier Ventures
              </p>
              <p className="mt-5 max-w-[50ch] text-[17px] lg:text-xl leading-relaxed lg:leading-relaxed text-[#25324a]">
                Ich gestalte das Wachstum von Softwareunternehmen. Dabei entscheide ich, wo wir in eigene Produkte investieren, wann wir zukaufen und wie wir KI für unsere Kunden einsetzen.
              </p>
              <div lang="en" className="mt-6 flex flex-wrap items-center gap-x-2 min-[370px]:gap-x-5 gap-y-2 text-[13px] min-[370px]:text-sm sm:gap-x-7 sm:text-base">
                <a href={'mailto:' + email} className="inline-flex min-h-11 items-center gap-1 sm:gap-3 rounded-full bg-[#193fae] px-3 sm:px-5 py-3 font-medium text-white hover:bg-[#112e86] focus-visible:outline-[#111d36]">
                  Email Me <ArrowUpRight className="hidden min-[360px]:block" size={16} aria-hidden />
                </a>
                <a href="#erfahrung" className={textLink}>Experience <ArrowDown className="hidden min-[360px]:block" size={16} aria-hidden /></a>
                <a href={linkedin} className={textLink}>LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
              </div>
            </div>
          </div>
        </section>
        <section id="entscheidung" className="bg-[#edf1f8]">
          <div className={frame + ' py-10 md:py-16'}>
            <h2 data-view="growth_view" className={heading} lang="en">Growth &amp; Value Creation</h2>
            <div className="mt-6 md:mt-9 divide-y divide-[#c4cfe0] border-y border-[#c4cfe0]">
              {growth.map(({ title, body, event }) => (
                <article key={title} data-view={event} className="grid gap-2 py-6 md:py-8 md:gap-6 md:grid-cols-[26%_1fr]">
                  <h3 lang="en" className="text-xl xl:text-2xl font-semibold tracking-tight text-balance">{title}</h3>
                  <p className={prose}>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="erfahrung" className={frame + ' py-10 md:py-16'}>
          <h2 data-view="experience_view" className={heading} lang="en">Selected Experience</h2>
          <dl className="mt-6 md:mt-9 divide-y divide-slate-300 border-y border-slate-300">
            {positions.map(({ company, role, detail, event }) => (
              <div key={company} data-view={event} className="grid gap-1 py-6 md:gap-6 md:grid-cols-[26%_1fr]">
                <dt className="text-xl xl:text-2xl font-semibold tracking-tight">{company}</dt>
                <dd>
                  <p lang="en" className="font-semibold text-base sm:text-lg text-[#354054]">{role}</p>
                  <p className={prose + ' mt-2'}>{detail}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer id="kontakt" className="bg-[#111d36] text-white">
        <div className={section}>
          <p lang="en" className="self-start text-xs font-semibold tracking-[.15em] uppercase text-[#b8caff] md:mt-3">Contact</p>
          <div>
            <h2 lang="en" className={heading}>In Conversation</h2>
            <p className="my-7 max-w-[55ch] text-lg leading-relaxed">Sie überlegen, ob Sie ein Produkt selbst entwickeln oder ein Unternehmen zukaufen? Eine kurze Nachricht zum Anlass genügt. Vertrauliche Details können wir im Gespräch klären.</p>
            <div className="flex items-center flex-wrap gap-x-7 gap-y-2 sm:text-xl">
              <a className={contactLink} href={'mailto:' + email}>{email}<ArrowUpRight size={18} aria-hidden /></a>
              <a className={contactLink} href="/kontakt/">Kontaktformular <ArrowUpRight size={18} aria-hidden /></a>
              <a className={contactLink} href={linkedin}>LinkedIn <ArrowUpRight size={18} aria-hidden /></a>
            </div>
          </div>
        </div>
        <div className={frame + ' flex flex-wrap items-center justify-between gap-3 border-t border-slate-600 py-8 text-sm text-slate-200'}>
          <p lang="en">Andreas Heumaier · Founder of Heumaier Ventures UG · Hamburg</p>
          <div className="flex flex-wrap items-center gap-x-6">
            <LegalLinks />
            <a lang="en" className={textLink} href="#profil">Back to Top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
