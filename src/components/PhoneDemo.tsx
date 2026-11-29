import { Stage, Phone, Bar, Icon, type Act } from '@/stageshow/kit'
import { site } from '@/apps'
import './phone-demo.css'

// Built with Stageshow (src/stageshow, MIT, benjitaylor/skills), starting from
// its phone-touch example.
//
// The story: an app's Settings screen (context), a tap on Privacy Policy
// (action), the in-app browser slides up showing this site's policy page
// (payoff). Done slides it away, so the loop ends where it began.
//
// Real strings: Settings, Terms of Service, Privacy Policy, Done, the domain,
// the page title and its first heading. Everything else is a bar.

type S = { open: boolean }
const START: S = { open: false }
const REST = { x: 300, y: 470 }

const script = async (a: Act<S>) => {
  await a.wait(1400)
  a.mark('tap')
  await a.click('privacy')
  a.put({ open: true })
  await a.wait(3600)
  a.mark('done')
  await a.click('done')
  a.put({ open: false })
  await a.wait(900)
  await a.move(REST)
  await a.wait(400)
}

// Filler rows: icon tile, a label bar, a chevron
const GENERAL = [92, 118, 76]
const MORE = [104, 84]

function Chevron() {
  return <Icon name="chevron-right" size={15} stroke={2.4} className="pd-chev" />
}

export default function PhoneDemo({ appName }: { appName: string }) {
  return (
    <Stage<S>
      width={400}
      height={520}
      compact={{ below: 400, width: 358, height: 480 }}
      theme="dark"
      initial={START}
      poster={{ open: true }}
      script={script}
      cursor={{ at: REST, style: 'touch' }}
      className="pd"
    >
      {(s, _rect, layout) => (
        <Phone width={layout === 'compact' ? 326 : 300} dark className="pd-phone">
          <div className="pd-settings" data-back={s.open || undefined}>
            <span className="pd-title">Settings</span>

            <div className="pd-group pd-profile">
              <span className="pd-avatar" />
              <span className="pd-profile__text">
                <Bar w={112} h={11} r={4} tone={4} />
                <Bar w={150} h={8} r={4} tone={2} />
              </span>
            </div>

            <div className="pd-group">
              {GENERAL.map((w, i) => (
                <div key={i} className="pd-row">
                  <span className="pd-tile" />
                  <Bar w={w} h={10} r={4} tone={3} />
                  <Chevron />
                </div>
              ))}
            </div>

            <div className="pd-group">
              <div className="pd-row">
                <span className="pd-tile"><Icon name="file" size={16} stroke={2} /></span>
                <span className="pd-label">Terms of Service</span>
                <Chevron />
              </div>
              <div className="pd-row" data-target="privacy">
                <span className="pd-tile"><Icon name="lock" size={16} stroke={2} /></span>
                <span className="pd-label">Privacy Policy</span>
                <Chevron />
              </div>
            </div>

            <div className="pd-group">
              {MORE.map((w, i) => (
                <div key={i} className="pd-row">
                  <span className="pd-tile" />
                  <Bar w={w} h={10} r={4} tone={3} />
                  <Chevron />
                </div>
              ))}
            </div>
          </div>

          {/* The in-app browser: kept mounted, slid in and out */}
          <div className="pd-sheet" data-open={s.open || undefined}>
            <div className="pd-bar">
              <span className="pd-done" data-target="done">Done</span>
              <span className="pd-url">
                <Icon name="lock" size={11} stroke={2.4} />
                {site.domain}
              </span>
              <span className="pd-bar__end" />
            </div>
            <div className="pd-page">
              <span className="pd-app">{appName}</span>
              <span className="pd-h1">Privacy Policy</span>
              <Bar w={132} h={8} r={4} tone={2} />
              <span className="pd-rule" />
              <span className="pd-h2">Overview</span>
              <div className="pd-lines">
                <Bar w="96%" h={8} r={4} tone={3} />
                <Bar w="90%" h={8} r={4} tone={3} />
                <Bar w="94%" h={8} r={4} tone={3} />
                <Bar w="52%" h={8} r={4} tone={3} />
              </div>
              <Bar w={168} h={12} r={4} tone={4} />
              <div className="pd-lines">
                <Bar w="92%" h={8} r={4} tone={3} />
                <Bar w="96%" h={8} r={4} tone={3} />
                <Bar w="70%" h={8} r={4} tone={3} />
              </div>
              <Bar w={124} h={12} r={4} tone={4} />
              <div className="pd-lines">
                <Bar w="94%" h={8} r={4} tone={3} />
                <Bar w="88%" h={8} r={4} tone={3} />
                <Bar w="96%" h={8} r={4} tone={3} />
                <Bar w="60%" h={8} r={4} tone={3} />
              </div>
            </div>
          </div>
        </Phone>
      )}
    </Stage>
  )
}
