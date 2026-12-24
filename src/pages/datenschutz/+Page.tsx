import { Company, Email, LegalPage, LegalSection } from '../../components/Legal';

export function Page() {
  return (
    <LegalPage title="Datenschutz">
      <LegalSection title="Verantwortlicher">
        <Company />
        <p>Geschäftsführer Andreas-Peter Heumaier<br />E-Mail <Email /></p>
      </LegalSection>
      <LegalSection title="Besuch der Website">
        <p>Wir nutzen Netlify, Inc. (USA) für das Hosting. Bei jedem Aufruf verarbeitet Netlify Ihre IP-Adresse, die angeforderte Webadresse und den Zeitpunkt des Zugriffs. Hinzukommen können technische Angaben zu Ihrem Browser und Gerät. Ohne die Verbindungsdaten kann der Server die Seite nicht ausliefern.</p>
        <p>Wir haben ein berechtigtes Interesse daran, die Website zuverlässig bereitzustellen, Störungen zu erkennen und Angriffe abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO.</p>
        <p>Wir führen kein eigenes Zugriffsprotokoll. Netlify löscht Protokolle im Rahmen seiner regulären Löschzyklen. Für die Speicherdauer ist maßgeblich, wie lange die Daten zur Fehleranalyse und zur Aufklärung von Sicherheitsvorfällen benötigt werden.</p>
      </LegalSection>
      <LegalSection title="Optionale Statistik">
        <p id="statistik" className="scroll-mt-8">Sie können diese Website und das Kontaktformular ohne Statistik nutzen. Ihre Wahl speichern wir für 180 Tage im lokalen Speicher Ihres Browsers, damit wir sie bei weiteren Aufrufen beachten können (§ 25 Abs. 2 Nr. 2 TDDDG und Art. 6 Abs. 1 Buchst. f DSGVO). Unser berechtigtes Interesse liegt darin, Ihre Entscheidung umzusetzen.</p>
        <p>Nur mit Ihrer Einwilligung laden wir auf der Startseite und der Kontaktseite Google Analytics 4 von Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Wir werten aus, über welche Quellen Besucher zu uns kommen, welche Abschnitte sichtbar sind, ob Kontaktlinks angeklickt werden und ob das Formular die Übermittlung bestätigt. Ihre Eingaben im Formular senden wir nicht an Google Analytics.</p>
        <p>Google verarbeitet dazu pseudonyme Kennungen in Cookies (_ga und _ga_H0F0RN52HL), Seitenaufrufe, Uhrzeiten, ausgewählte Kampagnenangaben, Browser- und Geräteinformationen und den ungefähren Standort. Google erhält technisch bedingt Ihre IP-Adresse. Nach <a href="https://support.google.com/analytics/answer/12017362?hl=de">Angaben von Google</a> werden IP-Adressen aus der EU zur Standortbestimmung verwendet und anschließend verworfen. Wir nutzen die Statistik nicht für personalisierte Werbung.</p>
        <p>Die Cookies setzen wir für höchstens 180 Tage. In Google Analytics beträgt die <a href="https://support.google.com/analytics/answer/7667196?hl=de">Aufbewahrungsfrist</a> für Ereignisdaten zwei Monate und für Nutzerdaten 14 Monate. Bei erneuter Aktivität beginnt die Frist für Nutzerdaten von vorn. Zusammengefasste Berichte können länger verfügbar bleiben. Google kann Daten in den USA verarbeiten. Näheres finden Sie unten und in den <a href="https://business.safety.google/adsprocessorterms/">Datenschutzbedingungen für Google Analytics</a>.</p>
        <p>Rechtsgrundlagen sind § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 Buchst. a DSGVO. Sie können Ihre Einwilligung jederzeit über „Statistik“ am Seitenende mit Wirkung für die Zukunft widerrufen. Wir beenden dann die Messung und löschen die Analyse-Cookies dieser Website. Die Rechtmäßigkeit der vorherigen Verarbeitung bleibt unberührt.</p>
      </LegalSection>
      <LegalSection title="Kontakt per E-Mail und Formular">
        <p id="formular" className="scroll-mt-8">Wenn Sie uns per E-Mail oder über das <a href="/kontakt/">Kontaktformular</a> schreiben, nutzen wir Ihre E-Mail-Adresse und Ihre Nachricht, um Ihre Anfrage zu bearbeiten. Beide Angaben brauchen wir, um Ihr Anliegen zu verstehen und Ihnen zu antworten. Für unser Postfach nutzen wir Gmail in Google Workspace (Google Cloud EMEA Limited, Irland).</p>
        <p>Bei Anfragen zu einem Vertrag mit Ihnen oder zu vorvertraglichen Maßnahmen auf Ihren Wunsch gilt Art. 6 Abs. 1 Buchst. b DSGVO. In anderen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse, geschäftliche Anfragen zu beantworten (Art. 6 Abs. 1 Buchst. f DSGVO).</p>
        <p>Wenn Sie das Formular absenden, nimmt Netlify Forms Ihre Angaben entgegen, speichert sie und benachrichtigt uns über neue Anfragen per E-Mail. Dabei verarbeitet Netlify auch technische Verbindungsdaten wie die IP-Adresse. Wenn Sie uns direkt per E-Mail schreiben, entfällt die Verarbeitung durch Netlify Forms und dessen Spamfilter.</p>
        <p>Gewöhnliche Anfragen löschen wir im Postfach und bei Netlify in der Regel etwa sechs Wochen nach Abschluss der Bearbeitung. Unterliegen Unterlagen einer gesetzlichen Aufbewahrungspflicht, bewahren wir sie für die vorgeschriebene Dauer auf (Art. 6 Abs. 1 Buchst. c DSGVO).</p>
      </LegalSection>
      <LegalSection title="Spamschutz im Formular">
        <p>Netlify lässt Formulareingaben durch Akismet von Automattic auf Spam prüfen. Dafür können Ihre E-Mail-Adresse, der Nachrichtentext und technische Angaben wie Ihre IP-Adresse an Automattic übermittelt werden. Unser berechtigtes Interesse liegt im Schutz vor Spam und Missbrauch des Formulars (Art. 6 Abs. 1 Buchst. f DSGVO).</p>
        <p>Nach den <a href="https://akismet.com/privacy/">Datenschutzhinweisen von Akismet</a> löscht der Dienst die meisten Daten zur Spamprüfung nach zwei Wochen bis 90 Tagen. Einzelne Daten können länger gespeichert bleiben.</p>
      </LegalSection>
      <LegalSection title="Datenübermittlung ins Ausland">
        <p>Netlify, Automattic und Google können Daten auch außerhalb des Europäischen Wirtschaftsraums verarbeiten, insbesondere in den USA. Für zertifizierte US-Empfänger gilt im Umfang ihrer Zertifizierung der Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework. Soweit kein Angemessenheitsbeschluss greift, sehen die Anbieter insbesondere die Standardvertragsklauseln der EU-Kommission vor.</p>
        <p>Die Regelungen und Verweise auf die Klauseln finden Sie in den Datenschutzvereinbarungen von <a href="https://www.netlify.com/pdf/netlify-dpa.pdf">Netlify</a>, <a href="https://automattic.com/privacy/">Automattic</a> und <a href="https://cloud.google.com/terms/data-processing-addendum">Google</a>. Eine Kopie der geltenden Garantien können Sie über <Email /> anfordern.</p>
      </LegalSection>
      <LegalSection title="LinkedIn">
        <p>Unser LinkedIn-Profil ist nur verlinkt. Erst wenn Sie den Link öffnen, stellt Ihr Browser eine Verbindung zu LinkedIn her. Dort gelten die <a href="https://www.linkedin.com/legal/privacy-policy">Datenschutzhinweise von LinkedIn</a>.</p>
      </LegalSection>
      <LegalSection title="Ihre Rechte">
        <p>Sie können Auskunft über Ihre personenbezogenen Daten verlangen. Unter den gesetzlichen Voraussetzungen können Sie Daten berichtigen oder löschen lassen, die Verarbeitung einschränken lassen und Ihr Recht auf Datenübertragbarkeit ausüben. Schreiben Sie uns dafür an <Email />.</p>
        <p>Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel bei der <a href="https://datenschutz-hamburg.de/service-information/beschwerde-oder-hinweis-einreichen">Hamburger Datenschutzaufsicht</a>.</p>
      </LegalSection>
      <LegalSection title="Ihr Widerspruchsrecht">
        <p>Wenn wir Ihre Daten aufgrund berechtigter Interessen verarbeiten, können Sie dem aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 Abs. 1 DSGVO). Wenden Sie sich dafür an <Email />.</p>
        <p>Wir verarbeiten die betroffenen Daten dann nur weiter, wenn wir zwingende schutzwürdige Gründe nachweisen können, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder wenn wir die Daten zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigen.</p>
      </LegalSection>
    </LegalPage>
  );
}
