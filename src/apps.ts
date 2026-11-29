// Add each app here. The slug becomes the URL: /<slug>/terms and /<slug>/privacy
export type App = {
  slug: string
  name: string
  effectiveDate: string // e.g. "November 29, 2026"
  icon?: string // optional: put the icon in /public and write its path, e.g. "/icons/my-app.png"
}

export const site = {
  developer: 'Legal', // TODO: your name or company name
  email: 'hi@breles.com',
  domain: 'legal.example.com', // TODO: the domain this site is hosted on
  country: 'Türkiye', // TODO: governing law country
}

export const apps: App[] = [
  { slug: 'example-app', name: 'Example App', effectiveDate: 'November 29, 2026' },
]
