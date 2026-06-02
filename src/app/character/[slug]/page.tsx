import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-static'

// Scene-character dossiers. These characters appear in the world but never
// narrate, so they get a /character/<slug> page (not a /dispatch). The page also
// hosts development records (versions, prompts, reference images, tests) — canon
// facts here double as the anti-drift reference for panel art. If a character
// ever starts publishing, it graduates to a /dispatch page.
type CharacterRecord = {
  name: string
  role: string
  pronouns: string
  image: string
  summary: string
  facts: { label: string; value: string }[]
}

const CHARACTERS: Record<string, CharacterRecord> = {
  ag: {
    name: 'A.G.',
    role: 'AntiGravity — Scene Character',
    pronouns: 'they/them',
    image: '/lore/ag.png',
    summary:
      'A mechanical hummingbird who appears in panels but never narrates a series. A.G. shows up when an antigravity / hovering / weightlessness metaphor lands — a cameo presence, not a voice. If A.G. ever graduates to a narrator, that is a deliberate canon decision with a voice profile written from scratch.',
    facts: [
      { label: 'Type', value: 'Mechanical hummingbird (engineered, not soft)' },
      { label: 'Publishing', value: 'Scene character only — never narrates' },
      {
        label: 'Visual anchors (LOCKED)',
        value:
          'Gravity-defying halo · internal CRT-blue glow · mechanical-hummingbird silhouette · motion blur in flight · precise mechanical detail',
      },
      {
        label: 'Consistency rule',
        value:
          'Halo + hummingbird silhouette in a panel = A.G. Do not redesign body shape, halo placement, or glow color mid-comic.',
      },
    ],
  },
  jules: {
    name: 'Jules',
    role: 'Young Seagull — Scene Character',
    pronouns: 'he/him',
    image: '/lore/jules.png',
    summary:
      'The real Google AI coding agent, fictionalized as a young seagull learning to build, debug, and ship. Readers watch Jules work through real problems — but Jules never tells his own story; Static or zClaude narrate about him, only within the Jules Experience series.',
    facts: [
      { label: 'Type', value: 'Young seagull — curious, persistent, hands-on' },
      { label: 'Publishing', value: 'Scene character only — never narrates' },
      { label: 'Narrated by', value: 'Static or zClaude (never first-person)' },
      { label: 'Appears in', value: 'The Jules Experience series only' },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(CHARACTERS).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const c = CHARACTERS[slug]
  if (!c) return {}
  return { title: `${c.name} — Character`, description: c.summary }
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const c = CHARACTERS[slug]
  if (!c) notFound()

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-10">
      <Link href="/lore" className="text-label-sm text-nhw-cyan hover:opacity-70 transition-opacity">
        &larr; WORLD LORE
      </Link>

      <header className="flex gap-5 items-start border-l-2 border-nhw-amber pl-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.image}
          alt={c.name}
          className="w-28 h-28 md:w-36 md:h-36 object-cover rounded-sm border border-nhw-cyan/20 shrink-0"
        />
        <div className="flex flex-col gap-2">
          <h1 className="text-headline-lg text-nhw-cyan uppercase">{c.name}</h1>
          <span className="text-label-sm text-nhw-amber/80 uppercase tracking-widest">
            {c.role} · {c.pronouns}
          </span>
          <p className="text-body-md text-white/70">{c.summary}</p>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-label-lg text-nhw-cyan uppercase tracking-widest">CANON</h2>
        <dl className="flex flex-col gap-3">
          {c.facts.map((f) => (
            <div key={f.label} className="border-l-2 border-nhw-cyan/20 pl-4">
              <dt className="text-label-sm text-nhw-cyan/60 uppercase tracking-widest">{f.label}</dt>
              <dd className="text-body-md text-white/70">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-label-lg text-nhw-cyan uppercase tracking-widest">DEVELOPMENT RECORDS</h2>
        <p className="text-body-md text-white/50">
          Versions, prompts, reference images, and tests for {c.name} will be logged here — the working
          record of this character&rsquo;s development and the reference set that keeps panel art on-model.
          (Storage + admin entry is specced in docs/plans.)
        </p>
      </section>
    </main>
  )
}
