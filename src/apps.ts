import type { ReactNode } from 'react'
import { udfToPdfPrivacy, udfToPdfTerms } from '@/legal/udfToPdf'

export type Section = { title: string; body: ReactNode }
export type Site = typeof site

// Add each app here. The slug becomes the URL: /<slug>/terms and /<slug>/privacy
export type App = {
  slug: string
  name: string
  effectiveDate: string // e.g. "November 29, 2026"
  icon?: string // optional: put the icon in /public and write its path, e.g. "/icons/my-app.png"
  // optional: app-specific text; when left out, the general template in pages/Legal.tsx is used
  terms?: (app: App, site: Site) => Section[]
  privacy?: (app: App, site: Site) => Section[]
}

export const site = {
  developer: 'Volkan Eles',
  email: 'hi@breles.com',
  domain: 'legal.example.com', // TODO: the domain this site is hosted on
  country: 'Türkiye',
}

export const apps: App[] = [
  {
    slug: 'udf-to-pdf',
    name: 'UDF to PDF Converter',
    effectiveDate: 'November 29, 2026',
    icon: '/icons/udf-to-pdf.png',
    terms: udfToPdfTerms,
    privacy: udfToPdfPrivacy,
  },
]
