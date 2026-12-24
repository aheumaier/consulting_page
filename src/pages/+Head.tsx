import { usePageContext } from 'vike-react/usePageContext';

const url = 'https://heumaierventures.com/';
const description = 'Andreas Heumaier, Group CTO bei Seven Education. Wie ich mit Produktstrategie, Zukäufen und eigenen KI-Produkten Wachstum gestalte.';

export function Head() {
  const path = usePageContext().urlPathname.replace(/\/$/, '');
  const summaries: Record<string, string> = {
    '/impressum': 'Anbieter, Kontakt und Registerangaben der Heumaier Ventures UG (haftungsbeschränkt).',
    '/datenschutz': 'Datenschutz beim Seitenaufruf und bei Kontakt über das Formular oder per E-Mail.',
    '/kontakt': 'Schreiben Sie Andreas Heumaier über das Kontaktformular oder direkt per E-Mail.',
  };
  const summary = summaries[path];
  if (summary) {
    const canonical = new URL(path + '/', url).href;
    return (
      <>
        <meta name="theme-color" content="#faf9f5" />
        <meta name="description" content={summary} />
        <meta property="og:description" content={summary} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content="de_DE" />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={canonical} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </>
    );
  }

  return (
    <>
      <meta name="theme-color" content="#faf9f5" />
      <meta name="description" content={description} />
      <meta name="author" content="Andreas Heumaier" />
      <meta name="google-site-verification" content="Y5nFWeyZvUlP58_JSFiLYEg6i7DrV4Eqd2HrzvDGNWY" />
      <meta name="google-site-verification" content="eBXzRZn9GBsFzQRo5_yqxWT-KNWLrPYhUtURpegexWM" />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={url + 'profil.png'} />
      <meta property="og:image:alt" content="Andreas Heumaier – Technology Executive | Software Strategy, Transformation &amp; Value Creation" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content="profile" />
      <meta property="og:locale" content="de_DE" />
      <meta property="og:site_name" content="Andreas Heumaier" />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <meta name="googlebot" content="index, follow" />

      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": url + "#profil",
            name: "Andreas Heumaier",
            jobTitle: "Group CTO",
            worksFor: { "@type": "Organization", name: "Seven Education" },
            url,
            sameAs: "https://www.linkedin.com/in/andreasheumaier/",
          }),
        }}
      />
    </>
  );
}
