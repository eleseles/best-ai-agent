import type { App } from '@/apps'

// The app's real icon when one is set in apps.ts; otherwise a quiet tile with
// its initial, until the icon is added.
export function AppIcon({ app, size = 48 }: { app: App; size?: number }) {
  const style = { width: size, height: size, borderRadius: size * 0.225 }
  if (app.icon) return <img src={app.icon} alt="" style={style} className="shrink-0 border object-cover" />
  return (
    <span
      aria-hidden
      style={style}
      className="grid shrink-0 place-items-center border bg-gradient-to-b from-[#26272b] to-[#141517] font-serif text-xl text-foreground/80"
    >
      {app.name.charAt(0)}
    </span>
  )
}
