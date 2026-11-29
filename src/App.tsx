import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'
import { apps, site } from '@/apps'
import Home from '@/pages/Home'
import Legal from '@/pages/Legal'
import Contact from '@/pages/Contact'

export default function App() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/:slug/terms" element={<Legal kind="terms" />} />
          <Route path="/:slug/privacy" element={<Legal kind="privacy" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function Wordmark() {
  return (
    <Link to="/" className="rounded-sm font-serif text-[22px] leading-none tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
      {site.developer}
    </Link>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Wordmark />
        <nav className="flex items-center gap-1 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              buttonVariants({ variant: 'ghost', size: 'sm', className: isActive ? 'text-foreground' : 'text-muted-foreground' })
            }
          >
            Apps
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              buttonVariants({ variant: isActive ? 'default' : 'outline', size: 'sm', className: 'ml-1 rounded-full px-3.5' })
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_auto_auto] md:gap-20">
        <div className="max-w-xs">
          <Wordmark />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Terms of Service and Privacy Policies for apps by {site.developer}.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-medium">Apps</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {apps.map((app) => (
              <li key={app.slug} className="flex gap-3 text-muted-foreground">
                <span className="text-foreground/90">{app.name}</span>
                <Link to={`/${app.slug}/terms`} className="hover:text-foreground">Terms</Link>
                <Link to={`/${app.slug}/privacy`} className="hover:text-foreground">Privacy</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-medium">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li><Link to="/contact" className="hover:text-foreground">Contact form</Link></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-foreground">{site.email}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-32 sm:px-6">
      <h1 className="font-serif text-5xl tracking-[-0.015em]">This page doesn’t exist.</h1>
      <p className="mt-4 text-muted-foreground">Check the link, or pick an app from the list.</p>
      <Link to="/" className={buttonVariants({ variant: 'outline', className: 'mt-8 rounded-full px-4' })}>
        See all apps
      </Link>
    </div>
  )
}
