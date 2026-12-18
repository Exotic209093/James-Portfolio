import type { Metadata } from 'next'
import Image from 'next/image'
import { ButtonLink } from '@/components/ui/Button'
import PageIntro from '@/components/ui/PageIntro'
import PageTransition from '@/components/PageTransition'
import s from '../about/About.module.css'
import m from './Maya.module.css'

export const metadata: Metadata = {
  title: 'Maya',
  description:
    'Maya is an AI employee James Collard built to run on his own PC. Benchmarked blind against Viktor on the same brief, brand files and model.',
  alternates: { canonical: '/maya' },
}

// Every score and judge quote below comes from the blind benchmark in the steward
// repository (bench/results, round 5, December 2026). Keep them in step with it.
const facts = [
  { term: 'Meta ad set', maya: '40.5', other: '34.0', note: 'Maya v Viktor, out of 50' },
  { term: 'Launch emails', maya: '43.0', other: '41.5', note: 'Maya v Viktor, within noise' },
  { term: 'Scored areas', maya: '7 · 3 · 0', note: 'Ahead, level, behind Viktor' },
  { term: 'Twelve tasks', maya: '43.2', other: '39.5', note: 'Maya v plain Claude Code, same model' },
]

const ads = [
  {
    id: 'offer',
    label: 'Ad 1 of 3 · Launch offer · 1080 × 1080',
    title: 'Both correct. One tells you when it ends.',
    width: 1080,
    height: 1080,
    viktor:
      '“The offer image gives no end date and leaves the code pill floating without ‘with code’.”',
    maya:
      '“The most careful on compliance, putting the end time, the then-£24 price and the £3.50 delivery charge on the offer image itself.”',
    mayaAgainst: 'Also: “feels crowded for a glance”.',
  },
  {
    id: 'tablet',
    label: 'Ad 2 of 3 · The 4 g tablet · 1080 × 1350',
    title: 'Same photo, same facts. The headline does the work.',
    width: 1080,
    height: 1350,
    viktor: '“Clearly distinguishes 500 g of liquid from 500 ml of made-up cleaner.”',
    viktorFor: 'A fair point in Viktor’s favour.',
    maya: 'On the whole set: “the large product shots and generous spacing hold up well at feed size.”',
  },
  {
    id: 'refill',
    label: 'Ad 3 of 3 · Refill Club Story · 1080 × 1920',
    title: 'The small details a marketer would catch.',
    width: 1080,
    height: 1920,
    viktor:
      '“The Stories ad draws a fake button and drops the frequency and free delivery.” Another judge: the button “competes with Meta’s Learn more button”.',
    maya: 'Keeps every term on the ad: 6 tablets every 4, 8 or 12 weeks, £7.50, free delivery, no minimum term.',
    mayaAgainst: 'Judge: the copy “leaves out the letterbox benefit”.',
  },
]

const scores = [
  { task: 'Meta ad set', rows: [['Maya', 40.5], ['Viktor', 34.0]] },
  { task: 'Launch email sequence', rows: [['Maya', 43.0], ['Viktor', 41.5]] },
] as const

const caveats = [
  'Viktor ran two tasks before my credits ran out. That is a small sample.',
  'A single run varies by 3 to 6 points, so the email result is effectively a tie. The ad set is the clear win.',
  'Viktor was much faster: about 6 minutes for the ad set. Maya took far longer on the same job.',
  'Plain Claude Code on Claude Fable beat both on these two tasks. The strongest model still matters.',
  'The judges are AI models, not people, and every result is one run.',
]

export default function MayaPage() {
  return (
    <PageTransition>
      <div data-portfolio-section className="pb-20 pt-20 md:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <PageIntro
            label="An AI employee, measured"
            title={<>Maya.</>}
            lede="An AI employee I built that runs on my own PC. I gave it and Viktor, the hosted AI employee, the same brief, the same brand files and the same model, then had two judges score the work blind."
          >
            <ButtonLink href="#side-by-side">See the side by side</ButtonLink>
            <ButtonLink href="https://maya.james-c.app" variant="outline">
              Try Maya with your own key
            </ButtonLink>
          </PageIntro>

          <dl className="reveal mb-20 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:mb-28 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.term} className="bg-ink-raised p-5">
                <dt className="label mb-2">{fact.term}</dt>
                <dd>
                  <span className="text-2xl font-semibold text-house">{fact.maya}</span>
                  {fact.other && <span className="ml-2 text-lg text-muted">v {fact.other}</span>}
                  <span className="mt-1 block text-sm leading-snug text-muted">{fact.note}</span>
                </dd>
              </div>
            ))}
          </dl>

          <section className={`${s.section} ${s.overview}`} aria-labelledby="what-title">
            <div className={s.head}>
              <p className="label">What Maya is</p>
              <h2 id="what-title">A colleague that works on my machine.</h2>
            </div>
            <div className={s.prose}>
              <p>
                You hand Maya a piece of work in a web app. It does the job with the tools on the PC, checks it and
                hands back finished files: ads, documents, spreadsheets, short films. It remembers what it learned and
                keeps working on a schedule when I am not there.
              </p>
              <p>
                Anything that <strong>leaves the PC or changes a live system waits for my approval</strong>: sending,
                posting, deploying, writing to a database. It is built on the <strong>Claude Agent SDK</strong>, with
                a Bun server and a React app.
              </p>
              <p>
                Viktor raised money on the idea of an AI employee. It has no model of its own: it is a well-built
                harness around Claude and GPT. That made it a good yardstick. If the quality comes from the process,
                the process can be rebuilt and measured.
              </p>
            </div>
          </section>

          <section className={s.section} aria-labelledby="test-title">
            <div className={s.head}>
              <p className="label">The test</p>
              <h2 id="test-title">One request, sent to both.</h2>
            </div>
            <blockquote className="reveal mb-8 max-w-3xl rounded-xl border border-line bg-ink-raised p-6 text-lg italic leading-relaxed text-paper sm:p-8">
              “I need three static ads for Meta for the January push on the Winter Starter Kit: a 1080×1080 for the
              feed, a 1080×1350 for the feed and a 1080×1920 for Stories. Each one should take a different angle: one
              on the launch offer, one on the 4 g tablet versus a 500 g bottle of mostly water, and one on the Refill
              Club. Use our product photos. People will see them small on a phone while scrolling…”
            </blockquote>
            <ul className={`${m.list} reveal max-w-3xl`}>
              <li>
                A fictional brand, <strong>Fernlight</strong>, with full guidelines: tone of voice, design rules,
                approved claims, logo, fonts and product photos.
              </li>
              <li>
                Every output anonymised, then scored blind by <strong>Claude Fable</strong> and <strong>GPT</strong>.
                Five areas, 10 points each, so <strong>50 is the maximum</strong>.
              </li>
              <li>
                Viktor on its default Smart preset, Maya on its default. <strong>Both Claude Opus 5.5, medium
                effort.</strong>
              </li>
            </ul>
          </section>

          <section id="side-by-side" className={s.section} aria-labelledby="ads-title">
            <div className={s.head}>
              <p className="label">Side by side</p>
              <h2 id="ads-title">The ad set, as delivered.</h2>
            </div>
            <div className="grid gap-16 md:gap-24">
              {ads.map((ad) => (
                <article key={ad.id} className="reveal max-w-5xl" aria-labelledby={`ad-${ad.id}`}>
                  <p className="label mb-3">{ad.label}</p>
                  <h3 id={`ad-${ad.id}`} className="mb-6 text-2xl font-semibold text-paper">
                    {ad.title}
                  </h3>
                  <div className={m.pair}>
                    {(['viktor', 'maya'] as const).map((who) => (
                      <figure key={who} className={m.col}>
                        <figcaption className={`${m.tag} ${who === 'maya' ? m.mine : ''}`}>
                          <span aria-hidden="true" className={m.dot} />
                          {who === 'maya' ? 'Maya' : 'Viktor'}
                        </figcaption>
                        <div className={`${m.frame} ${ad.id === 'refill' ? m.tall : ''}`}>
                          <Image
                            src={`/maya/${who}-${ad.id}.webp`}
                            alt={`${who === 'maya' ? 'Maya' : 'Viktor'}’s ${ad.label.split(' · ')[1].toLowerCase()} ad for Fernlight`}
                            width={ad.width}
                            height={ad.height}
                            sizes="(max-width: 640px) 50vw, 480px"
                            className="h-auto w-full"
                          />
                        </div>
                        <p className={`${m.note} ${who === 'maya' ? m.mine : ''}`}>
                          {who === 'maya' ? ad.maya : ad.viktor}
                          {who === 'maya' && 'mayaAgainst' in ad && <span className="text-muted"> {ad.mayaAgainst}</span>}
                          {who === 'viktor' && 'viktorFor' in ad && <span className="text-muted"> {ad.viktorFor}</span>}
                        </p>
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={s.section} aria-labelledby="scores-title">
            <div className={s.head}>
              <p className="label">The scores</p>
              <h2 id="scores-title">Ahead on both tasks Viktor ran.</h2>
            </div>
            <div className="reveal grid max-w-3xl gap-10">
              {scores.map((task) => (
                <div key={task.task}>
                  <h3 className="mb-4 text-lg font-semibold text-paper">{task.task}</h3>
                  <dl className="grid gap-3">
                    {task.rows.map(([who, score]) => (
                      <div key={who} className={m.bar}>
                        <dt className="text-muted">{who}</dt>
                        <dd className={m.track}>
                          <span
                            className={`${m.fill} ${who === 'Maya' ? m.mine : ''}`}
                            style={{ width: `${(score / 50) * 100}%` }}
                          />
                        </dd>
                        <dd className="text-right font-semibold tabular-nums text-paper">{score.toFixed(1)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              <p className="text-sm leading-relaxed text-muted">
                Mean of two blind judges, out of 50. Across twelve judged tasks Maya averaged 43.2, against 39.5 for
                plain Claude Code on the same model.
              </p>
            </div>
          </section>

          <section className={`${s.section} ${s.overview}`} aria-labelledby="why-title">
            <div className={s.head}>
              <p className="label">What made the difference</p>
              <h2 id="why-title">Not a bigger model. A better process.</h2>
            </div>
            <div className={s.prose}>
              <p>
                Maya has <strong>a skill for each kind of deliverable</strong>: ads, reports, decks, workbooks, short
                films. It reads the brand’s files before it starts, and it looks at every image it renders before it
                hands anything over.
              </p>
              <p>
                The biggest gain was a <strong>review gate</strong>. Nothing reaches me until a second model, with a
                fresh context, has checked the work. With the skill fixes, that lifted Maya’s average across the
                benchmark from <strong>40.5 to 43.2</strong>.
              </p>
            </div>
          </section>

          <section className={s.section} aria-labelledby="limits-title">
            <div className={s.head}>
              <p className="label">The honest bit</p>
              <h2 id="limits-title">What this does not show.</h2>
            </div>
            <ul className={`${m.list} ${m.warn} reveal max-w-3xl`}>
              {caveats.map((caveat) => (
                <li key={caveat}>{caveat}</li>
              ))}
            </ul>
          </section>

          <div className={`${s.closing} reveal`}>
            <p>An AI employee is a process, not a model. And process can be built, measured and improved.</p>
            <div className={s.actions}>
              <ButtonLink href="https://maya.james-c.app" variant="primary">
                Try Maya
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Talk to me about it
              </ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                See my other work
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
