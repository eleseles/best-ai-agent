import type { App, Section, Site } from '@/apps'

// Text specific to Calm Budget (iOS). Facts it relies on:
// - Stash, lists and palettes are stored only on the device; no account, analytics, ads or tracking.
// - Reminders are local notifications; no bank connection.
// - Subscriptions / lifetime purchase are sold through Apple; status is managed with RevenueCat.

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
const REVENUECAT_PRIVACY = 'https://www.revenuecat.com/privacy'

export function calmBudgetPrivacy(app: App, site: Site): Section[] {
  return [
    { title: 'Overview', body: <p>This Privacy Policy explains how {site.developer} ("we", "us") handles information when you use {app.name} (the "App"). In short: everything you enter stays on your device, and we do not collect personal information.</p> },
    { title: 'Your data', body: <>
      <p>Your balances, spending, bills, goals and wait list are stored <strong>only on your device</strong>. They are never sent to us or to any third party. Backup files are created only when you choose to, and you decide where to save them.</p>
    </> },
    { title: 'Notifications', body: <p>If you allow notifications, reminders (for example bill due dates) are scheduled locally on your device. No notification content is sent to us.</p> },
    { title: 'No bank connection', body: <p>The App does not connect to your bank and never asks for bank credentials. You enter amounts yourself.</p> },
    { title: 'Information we collect', body: <p>We do not collect personal information. The App has no account or sign-up, and it does not use analytics, advertising or tracking. We do not sell or share your data.</p> },
    { title: 'Purchases', body: <>
      <p>Pro is sold and charged by Apple through your Apple Account. We never receive your name, email address or payment details.</p>
      <p>To check whether Pro is active, the App uses <a href={REVENUECAT_PRIVACY}>RevenueCat</a>, a subscription management service. RevenueCat receives a random, anonymous app user ID, your App Store purchase history for the App, and basic technical data such as app version, OS version and store country. RevenueCat processes this data under its own privacy policy.</p>
    </> },
    { title: 'Data retention', body: <p>Your data stays on your device until you delete it or delete the App. Purchase records are kept by Apple and RevenueCat under their own policies.</p> },
    { title: "Children's privacy", body: <p>The App is not directed to children under 13, and we do not knowingly collect personal information from anyone.</p> },
    { title: 'Your rights', body: <p>Depending on where you live, including under Türkiye's Personal Data Protection Law (KVKK) and the GDPR, you may have the right to access, correct or delete personal data. Since we do not hold personal data about you, most requests can be met by deleting data in the App or deleting the App. For anything else, contact us below.</p> },
    { title: 'Changes to this policy', body: <p>We may update this policy from time to time. Changes take effect when posted on this page, with an updated effective date.</p> },
    { title: 'Contact', body: <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}

export function calmBudgetTerms(app: App, site: Site): Section[] {
  return [
    { title: 'Agreement', body: <p>These Terms of Service ("Terms") govern your use of {app.name} (the "App") provided by {site.developer} ("we", "us"). By downloading or using the App, you agree to these Terms and to Apple's <a href={APPLE_EULA}>Standard Licensed Application End User License Agreement</a>. If you do not agree, do not use the App.</p> },
    { title: 'Not financial advice', body: <p>The App is a personal budgeting tool. Numbers such as “safe to spend” are estimates based only on what you enter. They are not financial, tax or legal advice. You are responsible for your own financial decisions.</p> },
        { title: 'Pro', body: <>
      <p>Some features require Pro, available as an auto-renewable subscription (monthly or yearly, the yearly plan may include a free trial) or a one-time lifetime purchase.</p>
      <ul>
        <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
        <li>If a free trial is offered, any unused part of it ends when you buy a subscription.</li>
        <li>Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the period ends.</li>
        <li>You can manage or cancel your subscription in Settings &gt; Apple Account &gt; Subscriptions.</li>
        <li>Refunds are handled by Apple under its policies.</li>
      </ul>
    </> },
    { title: 'Acceptable use', body: <ul>
      <li>Do not use the App for any unlawful purpose.</li>
      <li>Do not copy, modify, reverse engineer or redistribute the App.</li>
    </ul> },
    { title: 'Intellectual property', body: <p>The App and its design are owned by {site.developer} and are protected by intellectual property laws. Your data remains yours.</p> },
    { title: 'Disclaimer', body: <p>The App is provided "as is" and "as available" without warranties of any kind, including the accuracy of calculations, to the fullest extent permitted by law.</p> },
    { title: 'Limitation of liability', body: <p>To the fullest extent permitted by law, {site.developer} is not liable for any indirect, incidental or consequential damages, including any financial loss.</p> },
    { title: 'Changes to these Terms', body: <p>We may update these Terms from time to time. Continued use of the App after changes are posted means you accept the updated Terms.</p> },
    { title: 'Governing law', body: <p>These Terms are governed by the laws of {site.country}.</p> },
    { title: 'Contact', body: <p>Questions about these Terms: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}
