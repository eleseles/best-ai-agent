import { useEffect, useState, type FormEvent } from 'react'
import { apps, site } from '@/apps'
import { Button } from '@/components/ui/button'

const select =
  "appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%238b8f97' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")] bg-[length:16px] bg-[position:right_14px_center] bg-no-repeat pr-10"

const field =
  'w-full rounded-xl border bg-card px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/25'

// No server: the form writes the email and hands it to the visitor's mail app
export default function Contact() {
  const [app, setApp] = useState(apps.length === 1 ? apps[0].name : '')
  const [topic, setTopic] = useState('Privacy question')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.title = `Contact – ${site.developer}`
    window.scrollTo(0, 0)
  }, [])

  const send = (e: FormEvent) => {
    e.preventDefault()
    const subject = [app, topic].filter(Boolean).join(': ')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked: the address is still on screen to select */
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-20">
      <div className="min-w-0">
        <h1 className="font-serif text-[40px] leading-[1.05] font-[380] tracking-[-0.02em] sm:text-[56px]">Contact</h1>
        <p className="mt-6 max-w-[42ch] text-[17px] leading-7 text-muted-foreground">
          Questions about an app’s terms, your data, or a request to delete it. Write to us and we’ll reply by email.
        </p>

        <div className="mt-10 border-t pt-8">
          <p className="text-sm text-muted-foreground">Email</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className="font-serif text-2xl tracking-[-0.01em] break-all hover:text-link">
              {site.email}
            </a>
            <Button variant="outline" size="sm" className="rounded-full px-3" onClick={copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>
      </div>

      <form onSubmit={send} className="min-w-0 rounded-2xl border bg-card/40 p-6 sm:p-8">
        <div className="grid gap-5">
          {apps.length > 1 && (
            <label className="grid gap-2 text-sm">
              <span className="font-medium">App</span>
              <select value={app} onChange={(e) => setApp(e.target.value)} className={`${field} ${select}`} required>
                <option value="" disabled>Choose an app</option>
                {apps.map((a) => (
                  <option key={a.slug}>{a.name}</option>
                ))}
              </select>
            </label>
          )}

          <label className="grid gap-2 text-sm">
            <span className="font-medium">Topic</span>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className={`${field} ${select}`}>
              <option>Privacy question</option>
              <option>Delete my data</option>
              <option>Terms question</option>
              <option>Something else</option>
            </select>
          </label>

          <label className="grid gap-2 text-sm">
            <span className="font-medium">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              required
              placeholder="How can we help?"
              className={`${field} resize-y leading-6`}
            />
          </label>

          <Button type="submit" size="lg" className="mt-1 h-11 rounded-full text-[15px]">
            Open in email app
          </Button>
          <p className="text-center text-xs text-muted-foreground">Your email app opens with the message filled in.</p>
        </div>
      </form>
    </div>
  )
}
