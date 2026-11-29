import type { App, Section, Site } from '@/apps'

// AI Deceased Photo Generator (Memorial Photo) – iOS.
// Facts: photos are sent to our server and an AI image provider (fal.ai) only to create the image; nothing is used for training;
// optional account via Supabase (Sign in with Apple / email); subscriptions via Apple + RevenueCat; generated photos are stored on device.

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'

export function memorialPhotoPrivacy(app: App, site: Site): Section[] {
  return [
    { title: 'Overview', body: <p>This Privacy Policy explains how {site.developer} ("we", "us") handles information when you use {app.name} (the "App"). The App helps you add a loved one who has passed away to a photo. We treat these photos with care and keep only what is needed to create your image.</p> },
    { title: 'Photos you choose', body: <>
      <p>When you create a memorial photo, the photos you select are uploaded over an encrypted connection to our server and to our AI image provider, <strong>fal.ai</strong>, only to generate your image.</p>
      <ul>
        <li>Photos are processed to create your image and are not used to train AI models.</li>
        <li>We do not keep your uploaded photos after your image is created. The generated image is available to the App through a temporary link and is then saved on your device.</li>
        <li>Saved memorial photos stay on your device until you delete them in the App or delete the App.</li>
      </ul>
    </> },
    { title: 'Account (optional)', body: <p>You can use the App without an account. If you choose to sign in with Apple or with email, we store your email address, your name if you provide it, and a user ID, using our authentication provider Supabase. You can delete your account at any time in Profile &gt; Delete account, which permanently removes it.</p> },
    { title: 'Purchases', body: <p>Subscriptions are sold and charged by Apple. We never receive your payment card details. We use RevenueCat to check your subscription status; it receives an anonymous app user ID, your App Store purchase history for the App and basic technical data such as app version and store country.</p> },
    { title: 'What we do not do', body: <ul>
      <li>We do not sell or share your personal data for advertising.</li>
      <li>We do not use analytics or tracking across other apps or websites.</li>
      <li>We do not use your photos to train AI models.</li>
    </ul> },
    { title: 'Your responsibilities', body: <p>Only upload photos you have the right to use. Do not upload photos of people without the right to do so, or of public figures.</p> },
    { title: "Children's privacy", body: <p>The App is not directed to children under 13, and we do not knowingly collect personal information from them.</p> },
    { title: 'Your rights', body: <p>Depending on where you live, including under the GDPR and Türkiye's KVKK, you may have the right to access, correct or delete your data. You can delete your account in the App, delete saved photos in the App, or contact us below.</p> },
    { title: 'Changes to this policy', body: <p>We may update this policy from time to time. Changes take effect when posted on this page, with an updated effective date.</p> },
    { title: 'Contact', body: <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}

export function memorialPhotoTerms(app: App, site: Site): Section[] {
  return [
    { title: 'Agreement', body: <p>These Terms govern your use of {app.name} (the "App") provided by {site.developer}. By using the App you agree to these Terms and to Apple's <a href={APPLE_EULA}>Standard Licensed Application End User License Agreement</a>.</p> },
    { title: 'What the App does', body: <p>The App uses artificial intelligence to create new images that combine photos you provide. Results are AI-generated artistic images, not real photographs of events, and may not be perfectly accurate.</p> },
    { title: 'Acceptable use', body: <ul>
      <li>Only use photos you have the right to use, of people you have the right to depict.</li>
      <li>Do not create images to deceive, harass, impersonate or harm anyone, or images of public figures.</li>
      <li>Do not present generated images as genuine photographs in legal, official or commercial contexts.</li>
      <li>Do not upload sexual, violent or unlawful content.</li>
    </ul> },
    { title: 'Premium subscription', body: <>
      <p>Some features require Premium, available as a weekly or monthly subscription or as a one-time lifetime purchase.</p>
      <ul>
        <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
        <li>Lifetime is a one-time purchase and does not renew.</li>
        <li>Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the period ends.</li>
        <li>Manage or cancel in Settings &gt; Apple Account &gt; Subscriptions. Refunds are handled by Apple.</li>
      </ul>
    </> },
    { title: 'Your content', body: <p>You keep the rights to your photos and to the images you create. You give us permission to process your photos only to provide the App.</p> },
    { title: 'Disclaimer', body: <p>The App is provided "as is" and "as available" without warranties of any kind, to the fullest extent permitted by law.</p> },
    { title: 'Limitation of liability', body: <p>To the fullest extent permitted by law, {site.developer} is not liable for any indirect, incidental or consequential damages arising from use of the App.</p> },
    { title: 'Changes', body: <p>We may update these Terms. Continued use of the App after changes are posted means you accept them.</p> },
    { title: 'Governing law', body: <p>These Terms are governed by the laws of {site.country}.</p> },
    { title: 'Contact', body: <p>Questions about these Terms: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}
