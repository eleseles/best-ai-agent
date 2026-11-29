import type { App, Section, Site } from '@/apps'

// Text specific to UDF to PDF Converter (iOS). Facts it relies on:
// - .udf files are parsed and PDFs generated entirely on the device; nothing is uploaded.
// - No account, analytics, ads or tracking.
// - Subscriptions are sold through Apple and their status is managed with RevenueCat.

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
const REVENUECAT_PRIVACY = 'https://www.revenuecat.com/privacy'

export function udfToPdfPrivacy(app: App, site: Site): Section[] {
  return [
    { title: 'Overview', body: <p>This Privacy Policy explains how {site.developer} ("we", "us") handles information when you use {app.name} (the "App"). In short: your documents never leave your device, and we do not collect personal information.</p> },
    { title: 'Your documents', body: <>
      <p>The App opens .udf files and converts them to PDF <strong>entirely on your device</strong>.</p>
      <ul>
        <li>Your documents and their contents are never uploaded to us or to any third party.</li>
        <li>Imported documents and generated PDFs are stored only in the App's private storage on your device.</li>
        <li>You can delete them at any time in the App, or by deleting the App.</li>
      </ul>
    </> },
    { title: 'Information we collect', body: <p>We do not collect personal information. The App has no account or sign-up, and it does not use analytics, advertising or tracking. We do not sell or share your data.</p> },
    { title: 'Purchases and subscriptions', body: <>
      <p>PRO subscriptions are sold and charged by Apple through your Apple Account. We never receive your name, email address or payment card details.</p>
      <p>To check whether your subscription is active, the App uses <a href={REVENUECAT_PRIVACY}>RevenueCat</a>, a subscription management service. RevenueCat receives a random, anonymous app user ID, your App Store purchase and transaction history for the App, and basic technical data such as app version, OS version and store country. It does not receive your documents. RevenueCat processes this data under its own privacy policy.</p>
    </> },
    { title: 'Data retention', body: <p>Documents stay on your device until you delete them. Subscription records are kept by Apple and RevenueCat under their own policies.</p> },
    { title: 'Security', body: <p>Because your documents are processed on the device and never transmitted by the App, they are protected by your device's own security. No method of storage is completely secure, so we cannot guarantee absolute security.</p> },
    { title: "Children's privacy", body: <p>The App is not directed to children under 13, and we do not knowingly collect personal information from anyone.</p> },
    { title: 'Your rights', body: <p>Depending on where you live, including under Türkiye's Personal Data Protection Law (KVKK) and the GDPR, you may have the right to access, correct or delete personal data. Since we do not hold personal data about you, most requests can be met by deleting documents in the App or deleting the App. For anything else, contact us below.</p> },
    { title: 'Changes to this policy', body: <p>We may update this policy from time to time. Changes take effect when posted on this page, with an updated effective date.</p> },
    { title: 'Contact', body: <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}

export function udfToPdfTerms(app: App, site: Site): Section[] {
  return [
    { title: 'Agreement', body: <p>These Terms of Service ("Terms") govern your use of {app.name} (the "App") provided by {site.developer} ("we", "us"). By downloading or using the App, you agree to these Terms and to Apple's <a href={APPLE_EULA}>Standard Licensed Application End User License Agreement</a>. If you do not agree, do not use the App.</p> },
    { title: 'Not an official service', body: <p>The App is an independent tool. It is <strong>not affiliated with, endorsed by or connected to</strong> the Ministry of Justice of the Republic of Türkiye, UYAP or any court or public authority.</p> },
    { title: 'No legal validity', body: <>
      <p>The App is for viewing and reading convenience only.</p>
      <ul>
        <li>PDFs created by the App are <strong>not certified copies</strong> and do not replace the original electronically signed document.</li>
        <li>The App <strong>does not verify electronic signatures</strong>. Any signature information shown is read from the file and is not validated.</li>
        <li>Conversion may not reproduce every detail of the original layout. Always check important documents against the original and through official channels.</li>
      </ul>
    </> },
    { title: 'Free version and PRO subscription', body: <>
      <p>The free version includes a limited number of conversions and adds a watermark to PDFs. A PRO subscription removes these limits.</p>
      <ul>
        <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
        <li>Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the period ends.</li>
        <li>You can manage or cancel your subscription in Settings &gt; Apple Account &gt; Subscriptions.</li>
        <li>Refunds are handled by Apple under its policies.</li>
      </ul>
    </> },
    { title: 'Your documents', body: <p>You are responsible for the documents you open with the App and for having the right to access and share them. We do not see or store your documents.</p> },
    { title: 'Acceptable use', body: <ul>
      <li>Do not use the App for any unlawful purpose.</li>
      <li>Do not present documents created with the App as certified or officially signed documents.</li>
      <li>Do not copy, modify, reverse engineer or redistribute the App.</li>
    </ul> },
    { title: 'Intellectual property', body: <p>The App and its design are owned by {site.developer} and are protected by intellectual property laws. Your documents remain yours.</p> },
    { title: 'Disclaimer', body: <p>The App is provided "as is" and "as available" without warranties of any kind, including accuracy of conversion, to the fullest extent permitted by law.</p> },
    { title: 'Limitation of liability', body: <p>To the fullest extent permitted by law, {site.developer} is not liable for any indirect, incidental or consequential damages, or for any loss arising from reliance on converted documents.</p> },
    { title: 'Changes to these Terms', body: <p>We may update these Terms from time to time. Continued use of the App after changes are posted means you accept the updated Terms.</p> },
    { title: 'Governing law', body: <p>These Terms are governed by the laws of {site.country}.</p> },
    { title: 'Contact', body: <p>Questions about these Terms: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}
