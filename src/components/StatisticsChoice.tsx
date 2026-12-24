import { useEffect, useRef, useState } from 'react';
import { applyChoice, observeChoice, readChoice, saveChoice } from '../utils/analytics';

export function StatisticsChoice() {
  const [decision, setDecision] = useState<ReturnType<typeof readChoice>>();
  const [editing, setEditing] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => observeChoice(setDecision), []);
  useEffect(() => {
    if (decision !== undefined) return applyChoice(decision, () => setDecision(readChoice()));
  }, [decision]);
  useEffect(() => {
    const open = () => {
      setEditing(true);
      requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
    };
    document.addEventListener('open-statistics', open);
    return () => document.removeEventListener('open-statistics', open);
  }, []);

  const show = decision !== undefined && (!decision || editing);
  useEffect(() => {
    const element = panel.current;
    if (!show || !element) return;
    const root = document.documentElement;
    const resize = new ResizeObserver(() => {
      root.style.scrollPaddingBottom = element.offsetHeight + 8 + 'px';
    });
    resize.observe(element);
    return () => {
      resize.disconnect();
      root.style.removeProperty('scroll-padding-bottom');
    };
  }, [show]);

  if (!show) return null;
  const choose = (choice: 'yes' | 'no') => {
    if (choice !== decision?.choice) setDecision(saveChoice(choice));
    if (editing) document.getElementById('statistics-settings')?.focus({ preventScroll: true });
    setEditing(false);
  };
  const button = 'min-h-11 rounded-full border border-[#193fae] px-4 py-2 text-sm font-semibold text-[#193fae] hover:bg-[#193fae] hover:text-white';
  return (
    <aside ref={panel} aria-labelledby="statistics-title" className="sticky bottom-0 z-30 mx-auto max-h-[60dvh] overflow-y-auto border-t border-[#bcc6db] bg-white px-[6%] py-4 text-[#111d36] shadow-[0_-8px_32px_#111d3610] sm:py-5">
      <div className="mx-auto flex max-w-[1250px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="max-w-[80ch]">
          <h2 id="statistics-title" tabIndex={-1} className="font-semibold">Optionale Statistik</h2>
          <p className="mt-1 text-sm leading-relaxed text-[#354054]">
            Mit Ihrer Zustimmung nutzt diese Seite Google Analytics und Cookies, um Seitenaufrufe, sichtbare Abschnitte und Kontaktaktionen auszuwerten. Daten können in die USA gelangen. Sie können Ihre Wahl jederzeit unter „Statistik“ ändern.{' '}
            <a className="text-[#193fae] underline underline-offset-2" href="/datenschutz/#statistik">Datenschutz</a>
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3">
          <button type="button" className={button} onClick={() => choose('no')}>{decision?.choice === 'yes' ? 'Widerrufen' : 'Ablehnen'}</button>
          <button type="button" className={button} onClick={() => choose('yes')}>{decision?.choice === 'yes' ? 'Beibehalten' : 'Zustimmen'}</button>
        </div>
      </div>
    </aside>
  );
}
