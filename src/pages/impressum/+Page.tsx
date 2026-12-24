import { Company, Email, LegalPage, LegalSection } from '../../components/Legal';

export function Page() {
  return (
    <LegalPage title="Impressum">
      <LegalSection title="Anbieter nach § 5 DDG">
        <Company />
        <p>Vertreten durch den Geschäftsführer Andreas-Peter Heumaier</p>
      </LegalSection>
      <LegalSection title="Kontakt">
        <p>E-Mail <Email /><br /><a className="inline-flex min-h-11 items-center" href="/kontakt/">Kontaktformular</a></p>
      </LegalSection>
      <LegalSection title="Handelsregister">
        <p>Amtsgericht Hamburg · HRB 178758</p>
      </LegalSection>
      <LegalSection title="Umsatzsteuer">
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG<br />DE458044118</p>
      </LegalSection>
    </LegalPage>
  );
}
