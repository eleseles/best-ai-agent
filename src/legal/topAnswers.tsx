import type { App, Section, Site } from '@/apps'

// Top Answers: Party Game – iOS + player web page (top-answers-game.web.app).
// Facts: no account; anonymous Firebase sign-in to run game rooms (Realtime Database); player names + team are stored
// only while the room is open; no analytics/ads; purchases via Apple + RevenueCat; settings stored on device.

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'

export function topAnswersPrivacy(app: App, site: Site): Section[] {
  return [
    { title: 'Overview', body: <p>This Privacy Policy explains how {site.developer} ("we", "us") handles information when you use {app.name} (the "App") and its player web page. The App is a party game: a host runs a game room and players join from their phones. We collect as little as possible.</p> },
    { title: 'Game rooms', body: <>
      <p>To connect the host and players in real time, the App and the player page use Google Firebase (Realtime Database and anonymous sign-in).</p>
      <ul>
        <li>No account, email or password is needed. Firebase creates a random anonymous ID for each device.</li>
        <li>Players enter a display name of their choice and pick a team. The name, team, buzzer presses and game scores are stored only while the room is open.</li>
        <li>When the host closes the room, its data is deleted. Please do not use a full real name or any sensitive information as a display name.</li>
      </ul>
    </> },
    { title: 'Purchases', body: <p>Purchases and subscriptions are sold and charged by Apple. We never receive your payment card details. We use RevenueCat to check whether you have Pro; it receives an anonymous app user ID, your App Store purchase history for the App and basic technical data such as app version and store country.</p> },
    { title: 'On your device', body: <p>Your settings (such as sounds) and your Pro status are stored on your device. The player page may remember the last name you typed in your browser so you do not need to type it again.</p> },
    { title: 'What we do not do', body: <ul>
      <li>We do not show ads or sell or share your data for advertising.</li>
      <li>We do not use analytics or tracking across other apps or websites.</li>
      <li>We do not access your contacts, photos, location, camera or microphone.</li>
    </ul> },
    { title: "Children's privacy", body: <p>The App is a family game and may be played by children with an adult host. We do not knowingly collect personal information from children; the only information entered is a display name that is deleted when the room closes.</p> },
    { title: 'Your rights', body: <p>Depending on where you live, including under the GDPR and Türkiye's KVKK, you may have the right to access, correct or delete your data. Room data is deleted automatically when a room closes; you can also contact us below.</p> },
    { title: 'Changes to this policy', body: <p>We may update this policy from time to time. Changes take effect when posted on this page, with an updated effective date.</p> },
    { title: 'Contact', body: <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}

export function topAnswersTerms(app: App, site: Site): Section[] {
  return [
    { title: 'Agreement', body: <p>These Terms govern your use of {app.name} (the "App") and its player web page, provided by {site.developer}. By using the App you agree to these Terms and to Apple's <a href={APPLE_EULA}>Standard Licensed Application End User License Agreement</a>.</p> },
    { title: 'What the App does', body: <p>The App is a survey-style party game. Survey answers and points are created for entertainment and are not the results of a scientific survey. The App is not affiliated with, endorsed by or connected to any television show.</p> },
    { title: 'Fair play', body: <ul>
      <li>Choose display names that are respectful. Do not use names that are offensive or impersonate others.</li>
      <li>Do not attempt to disrupt game rooms or the service.</li>
    </ul> },
    { title: 'Top Answers Pro', body: <>
      <p>The Family pack and games of up to 3 rounds are free. Top Answers Pro unlocks all question packs and games of up to 7 rounds, as a one-time purchase ("All packs") or a yearly subscription ("Pro yearly") that also includes new seasonal packs.</p>
      <ul>
        <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
        <li>"All packs" is a one-time purchase and does not renew.</li>
        <li>"Pro yearly" renews automatically unless cancelled at least 24 hours before the end of the current period. Your account is charged for renewal within 24 hours before the period ends.</li>
        <li>Manage or cancel in Settings &gt; Apple Account &gt; Subscriptions. Refunds are handled by Apple.</li>
      </ul>
    </> },
    { title: 'Content', body: <p>Questions, answers, sounds and design in the App are owned by {site.developer}. You may use them to play the game, including at private parties and office events.</p> },
    { title: 'Disclaimer', body: <p>The App is provided "as is" and "as available" without warranties of any kind, to the fullest extent permitted by law. Real-time play depends on your internet connection.</p> },
    { title: 'Limitation of liability', body: <p>To the fullest extent permitted by law, {site.developer} is not liable for any indirect, incidental or consequential damages arising from use of the App.</p> },
    { title: 'Changes', body: <p>We may update these Terms. Continued use of the App after changes are posted means you accept them.</p> },
    { title: 'Governing law', body: <p>These Terms are governed by the laws of {site.country}.</p> },
    { title: 'Contact', body: <p>Questions about these Terms: <a href={`mailto:${site.email}`}>{site.email}</a></p> },
  ]
}
