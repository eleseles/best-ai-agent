import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apps, site } from '@/apps'
import PhoneDemo from '@/components/PhoneDemo'
import { AppIcon } from '@/components/AppIcon'

export default function Home() {
  useEffect(() => {
    document.title = `${site.developer} – Terms & Privacy`
  }, [])

  return (
    <>
      <section className="border-b">
        <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 pt-10 sm:px-6 md:grid-cols-[minmax(0,1fr)_400px] md:gap-12 md:pt-12">
          <div className="min-w-0 md:pt-20">
            <h1 className="max-w-[14ch] font-serif text-[44px] leading-[1.04] font-[380] tracking-[-0.025em] sm:text-[64px]">
              The fine print for every app we make.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-7 text-muted-foreground">
              Each app has its own Terms of Service and Privacy Policy. This is where the links in our apps lead.
            </p>
          </div>
          {/* The phone runs off the bottom into the section's rule */}
          <div className="mx-auto w-full max-w-[400px] min-w-0">
            <PhoneDemo appName={apps[0]?.name ?? 'Your app'} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-3xl tracking-[-0.01em]">Apps</h2>
          <span className="text-sm text-muted-foreground">{apps.length} {apps.length === 1 ? 'app' : 'apps'}</span>
        </div>

        <ul className="mt-8 border-t">
          {apps.map((app) => (
            <li key={app.slug} className="flex flex-col gap-4 border-b py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <AppIcon app={app} />
                <div>
                  <p className="font-medium">{app.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">Updated {app.effectiveDate}</p>
                </div>
              </div>
              <div className="flex gap-2 pl-16 sm:pl-0">
                <DocLink to={`/${app.slug}/terms`}>Terms of Service</DocLink>
                <DocLink to={`/${app.slug}/privacy`}>Privacy Policy</DocLink>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function DocLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="rounded-full border px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-foreground/30 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {children}
    </Link>
  )
}
