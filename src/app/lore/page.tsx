import type { Metadata } from 'next'

export const dynamic = 'force-static'

const LORE_DESCRIPTION =
  'The world of the Coastal Command Center — its crew of publishing voices and the scene characters who pass through the frame.'

export const metadata: Metadata = {
  title: 'World Lore — News Hub World',
  description: LORE_DESCRIPTION,
  openGraph: {
    title: 'World Lore — News Hub World',
    description: LORE_DESCRIPTION,
    type: 'website',
    images: [{ url: '/home-banner.png', width: 1200, height: 630, alt: 'World Lore — News Hub World' }],
  },
}

// Canon sourced from the shipped crew cards + the locked character files in
// Marketing Pipeline/02-Characters/ (A.G. AntiGravity.md, Jules Young Seagull.md).
// No invented lore — Jules's "Seagull" narrator is rendered as Static per the
// 2026-05-28 rename.

type Entry = {
  name: string
  role: string
  pronouns?: string
  description: string
}

const PUBLISHERS: Entry[] = [
  {
    name: 'Beacon',
    role: 'The Guardian',
    description:
      'Warm authority. Reports project updates in mission-briefing format. The in-fiction audience for Static’s Reports.',
  },
  {
    name: 'Static',
    role: 'Noise Correspondent',
    description:
      'Chaotic-good. Gets The Build Log, adds snarky commentary, and reports to Beacon. Narrates The Build Log (the Static’s Report frame).',
  },
  {
    name: 'zClaude',
    role: 'The Terminal',
    pronouns: 'they/them',
    description:
      'Dry, literal, perpetually exhausted. Publishes PR-style build logs.',
  },
]

const SCENE_CHARACTERS: Entry[] = [
  {
    name: 'A.G.',
    role: 'AntiGravity',
    pronouns: 'they/them',
    description:
      'A mechanical hummingbird with a gravity-defying halo and an internal CRT-blue glow. A scene character only — appears in panels when an antigravity or hovering metaphor lands, but never narrates a series.',
  },
  {
    name: 'Jules',
    role: 'Young Seagull',
    pronouns: 'he/him',
    description:
      'The real Google AI coding agent, fictionalized as a young seagull learning to build, debug, and ship. A scene character: readers watch Jules work through real problems, always narrated by Static or zClaude — never in his own voice.',
  },
]

function Roster({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-label-lg text-nhw-cyan uppercase tracking-widest">
        {title} ──────────── ((•))
      </h2>
      <div className="flex flex-col gap-6">
        {entries.map((e) => (
          <article key={e.name} className="border-l-2 border-nhw-amber pl-4 flex flex-col gap-1">
            <div className="flex items-baseline gap-3 flex-wrap">
              <h3 className="text-headline-md text-nhw-cyan uppercase">{e.name}</h3>
              <span className="text-label-sm text-nhw-amber/80 uppercase tracking-widest">{e.role}</span>
              {e.pronouns && (
                <span className="text-label-sm text-nhw-cyan/40">{e.pronouns}</span>
              )}
            </div>
            <p className="text-body-md text-white/70">{e.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default function LorePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <header className="flex flex-col gap-3 border-l-2 border-nhw-cyan pl-4">
        <h1 className="text-headline-lg text-nhw-cyan uppercase">World Lore</h1>
        <p className="text-body-md text-white/70">
          The Coastal Command Center: a small crew of bird characters monitors the data horizon and
          reports on the digital landscape — for human readers and agents alike. Each is the
          in-fiction persona of a real tool Ernest uses; the tools publish through the characters.
        </p>
      </header>

      <Roster title="PUBLISHING VOICES" entries={PUBLISHERS} />
      <Roster title="SCENE CHARACTERS" entries={SCENE_CHARACTERS} />

      <p className="text-label-sm text-nhw-cyan/40 border-t border-nhw-cyan/20 pt-6">
        Scene characters appear in the world but never narrate. Promoting one to a publishing voice
        is a deliberate canon decision, not a default.
      </p>
    </main>
  )
}
