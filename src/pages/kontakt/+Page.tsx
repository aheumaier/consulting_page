import { useState, type FormEvent } from 'react';
import { track } from '../../utils/analytics';
import { ArrowRight } from 'lucide-react';
import { Email, LegalPage } from '../../components/Legal';

const field = 'mt-2 block w-full rounded-md border border-[#738198] bg-white px-4 py-3 font-normal text-[#111d36] focus-visible:outline-[#193fae]';

export function Page() {
  const [status, setStatus] = useState<'idle' | 'pending' | 'sent' | 'error'>('idle');

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'pending') return;
    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.set(key, String(value).trim()));
    const message = form.elements.namedItem('message') as HTMLTextAreaElement;
    if (!body.get('message')) {
      message.setCustomValidity('Bitte schreiben Sie eine kurze Nachricht.');
      message.reportValidity();
      return;
    }

    setStatus('pending');
    try {
      const result = await fetch(form.action, {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(15000),
      });
      setStatus(result.ok ? 'sent' : 'error');
      if (result.ok) track('contact_form_success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <LegalPage title="Kontakt">
      <div className="grid gap-7 py-6 md:grid-cols-[35%_1fr] md:gap-[5%] md:py-8">
        <div className="text-[17px] leading-relaxed text-[#354054] md:text-lg">
          <h2 className="text-xl font-semibold tracking-tight text-[#111d36] md:text-2xl">Andreas Heumaier</h2>
          <p className="mb-2 mt-2 max-w-[34ch] md:mb-4">Worum geht es bei Ihnen? Eine kurze Nachricht genügt. Vertrauliche Details können wir im Gespräch klären.</p>
          <p className="text-[#193fae] underline underline-offset-4 [overflow-wrap:anywhere]"><Email /></p>
        </div>
        <div className="max-w-[620px]">
          <div role="status" className="text-lg font-medium" aria-live="polite">
            {status === 'sent' && <p>Vielen Dank. Ihre Nachricht wurde übermittelt.</p>}
          </div>
          {status !== 'sent' && (
            <form name="kontakt" method="post" action="/" onSubmit={send} className="flex flex-col items-start gap-5">
              <input type="hidden" name="form-name" value="kontakt" />
              <label hidden>Dieses Feld leer lassen<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
              <label className="block w-full font-semibold">
                Ihre E-Mail-Adresse
                <input className={field} name="email" type="email" required autoComplete="email" maxLength={254} readOnly={status === 'pending'} />
              </label>
              <label className="block w-full font-semibold">
                Ihre Nachricht
                <textarea className={field} name="message" rows={5} maxLength={3000} required readOnly={status === 'pending'}
                  onInput={event => event.currentTarget.setCustomValidity('')} />
              </label>
              <p className="text-[15px] leading-relaxed text-[#354054]">Beide Felder sind erforderlich.{' '}
                <a className="text-[#193fae] underline underline-offset-4" href="/datenschutz/#formular" target="_blank" rel="noopener noreferrer">Datenschutzhinweise<span className="sr-only"> (neuer Tab)</span></a>
              </p>
              {status === 'error' && <p role="alert" className="text-[#962018] [&_a]:underline">Der Versand konnte nicht bestätigt werden. Ihre Eingaben bleiben erhalten. Sie erreichen mich auch direkt unter <Email />.</p>}
              <button type="submit" disabled={status === 'pending'} className="inline-flex items-center gap-3 rounded-full bg-[#193fae] px-5 py-3 font-medium text-white hover:bg-[#112e86] focus-visible:outline-[#111d36] disabled:opacity-70">
                {status === 'pending' ? 'Wird gesendet …' : 'Nachricht senden'} <ArrowRight size={17} aria-hidden />
              </button>
            </form>
          )}
        </div>
      </div>
    </LegalPage>
  );
}
