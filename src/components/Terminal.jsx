import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { journey } from '../data/journey'
import Split from './Split'
import Note from './Note'

/* ──────────────────────────────────────────────────────────────
   "Ask my terminal" — a small interactive shell built from the
   same data files as the rest of the site, so it never drifts.
   Supports Tab completion, ↑/↓ history and clickable chips.
   ────────────────────────────────────────────────────────────── */

const certStep = journey.find((s) => s.certs)
const hackStep = journey.find((s) => s.when === 'Hackathon')
const eventStep = journey.find((s) => s.events)
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

const PROMPT = 'shruti@portfolio:~$'

const COMMANDS = {
  help: () => [
    'Available commands:',
    ['  whoami', '— who I am'],
    ['  projects', '— everything I’ve built'],
    ['  open <name>', '— open a project (try: open chiktsa)'],
    ['  skills', '— my toolkit'],
    ['  certs', '— certifications'],
    ['  hackathon', '— hackathons & challenges'],
    ['  contact', '— ways to reach me'],
    ['  github', '— open my GitHub'],
    ['  clear', '— clear the screen'],
    { tone: 'dim', text: 'Tip: Tab completes, ↑/↓ scroll through history.' },
  ],
  whoami: () => [
    { tone: 'accent', text: site.name },
    site.education,
    `Exploring ${site.now.find((n) => n.label === 'Exploring')?.value || 'AI / ML'} — learning by building real projects.`,
  ],
  projects: () => [
    ...projects.map((p) => [`  ${p.index}  ${p.name}`, `— ${p.kicker}`]),
    { tone: 'dim', text: 'Type “open <name>” to open one.' },
  ],
  skills: () =>
    skillGroups.map((g) => [`  ${g.title}`, g.items.map((i) => i.name).join(' · ')]),
  certs: () =>
    certStep
      ? [
          ...certStep.certs.map((c) => [`  ✓ ${c.name}`, `Microsoft Certified · ${c.date} · verify: ${c.code}`]),
          { tone: 'dim', text: 'Verify at verify.certiport.com' },
        ]
      : ['No certifications listed yet.'],
  hackathon: () => [
    ...(hackStep ? [{ tone: 'accent', text: hackStep.title }, hackStep.body] : []),
    ...(eventStep ? eventStep.events.map((e) => [`  ✓ ${e.name}`, `${e.org} · ${e.date}`]) : []),
  ],
  contact: () => [
    ['  email', site.email],
    ['  linkedin', site.links.linkedin.replace('https://www.', '')],
    ['  github', site.links.github.replace('https://', '')],
  ],
  github: () => {
    window.open(site.links.github, '_blank', 'noopener')
    return [{ tone: 'accent', text: `Opening ${site.links.github} …` }]
  },
  ls: () => [['  about/  work/  toolkit/  journey/  contact/', '']],
  date: () => [new Date().toString()],
  echo: (args) => [args.join(' ')],
  sudo: (args) =>
    args.join(' ').toLowerCase().includes('hire')
      ? [
          { tone: 'accent', text: '[sudo] permission granted ✓' },
          `Great choice. Say hi at ${site.email} — I’d love to hear from you.`,
        ]
      : [{ tone: 'error', text: 'Nice try. Only “sudo hire shruti” works here.' }],
}

const openProject = (args) => {
  const q = slug(args.join(''))
  if (!q) return [{ tone: 'error', text: 'Usage: open <project name>' }]
  const p = projects.find((x) => slug(x.name).startsWith(q) || slug(x.id).startsWith(q))
  if (!p) return [{ tone: 'error', text: `No project called “${args.join(' ')}”. Try: projects` }]
  const url = p.links.live || p.links.github
  if (!url) return [`${p.name} isn’t online yet — code coming to GitHub soon.`]
  window.open(url, '_blank', 'noopener')
  return [{ tone: 'accent', text: `Opening ${p.name} → ${url.replace('https://', '')}` }]
}

const ALL = [...Object.keys(COMMANDS), 'open', 'clear']
const CHIPS = ['help', 'whoami', 'projects', 'skills', 'certs', 'hackathon', 'contact', 'sudo hire shruti']

const WELCOME = [
  { tone: 'dim', text: 'Welcome! This terminal knows everything on this page.' },
  { tone: 'dim', text: 'Type “help” to start, or tap a command below.' },
]

export default function Terminal() {
  const [lines, setLines] = useState(() => WELCOME.map((l) => ({ ...l, kind: 'out' })))
  const [value, setValue] = useState('')
  const history = useRef([])
  const hIndex = useRef(-1)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const run = (raw) => {
    const input = raw.trim()
    if (!input) return
    history.current.unshift(input)
    hIndex.current = -1
    const [cmd, ...args] = input.split(/\s+/)
    const name = cmd.toLowerCase()
    if (name === 'clear') {
      setLines([])
      return
    }
    let out
    if (name === 'open') out = openProject(args)
    else if (COMMANDS[name]) out = COMMANDS[name](args)
    else out = [{ tone: 'error', text: `command not found: ${cmd}. Type “help” for the list.` }]
    setLines((prev) => [
      ...prev,
      { kind: 'in', text: input },
      ...out.map((o) =>
        Array.isArray(o)
          ? { kind: 'out', key: o[0], text: o[1] }
          : typeof o === 'string'
            ? { kind: 'out', text: o }
            : { kind: 'out', ...o }
      ),
    ])
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      run(value)
      setValue('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(hIndex.current + 1, history.current.length - 1)
      if (next >= 0) {
        hIndex.current = next
        setValue(history.current[next])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = hIndex.current - 1
      hIndex.current = Math.max(next, -1)
      setValue(next >= 0 ? history.current[next] : '')
    } else if (e.key === 'Tab') {
      const v = value.trim().toLowerCase()
      if (!v) return
      e.preventDefault()
      if (v.startsWith('open ')) {
        const q = slug(v.slice(5))
        const p = projects.find((x) => slug(x.name).startsWith(q))
        if (p) setValue(`open ${p.name}`)
      } else {
        const match = ALL.find((c) => c.startsWith(v))
        if (match) setValue(match)
      }
    }
  }

  return (
    <section id="terminal" className="term on-paper" aria-labelledby="term-title">
      <div className="wrap grid term__grid">
        <div className="term__aside">
          <p className="label">§ 02 — Ask my terminal</p>
          <Split
            as="h2"
            id="term-title"
            className="term__title display"
            parts={[{ t: 'Prefer the ' }, { t: 'command line?', className: 'serif accent' }]}
          />
          <p className="term__lede" data-reveal="up">
            Everything on this page, one command away. Type a command, or tap one of the chips — it’s a real little
            shell with history and tab-completion.
          </p>
          <Note className="term__note" rotate={-4} arrow="right">
            go on, type something
          </Note>
        </div>

        <div className="term__main">
          <div className="shell" onClick={() => inputRef.current?.focus({ preventScroll: true })}>
            <div className="shell__bar" aria-hidden="true">
              <span className="shell__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="shell__title">shruti@portfolio — zsh</span>
            </div>
            <div className="shell__body" ref={bodyRef} data-lenis-prevent role="log" aria-live="polite">
              {lines.map((l, i) =>
                l.kind === 'in' ? (
                  <p className="shell__line" key={i}>
                    <span className="shell__prompt">{PROMPT}</span> {l.text}
                  </p>
                ) : (
                  <p className={`shell__out ${l.tone ? `is-${l.tone}` : ''}`} key={i}>
                    {l.key && <span className="shell__key">{l.key}</span>}
                    {l.text}
                  </p>
                )
              )}
              <div className="shell__input-row">
                <label htmlFor="shell-input" className="shell__prompt">
                  {PROMPT}
                </label>
                <input
                  id="shell-input"
                  ref={inputRef}
                  className="shell__input"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  spellCheck="false"
                  autoComplete="off"
                  autoCapitalize="off"
                  aria-label="Terminal command"
                />
              </div>
            </div>
          </div>

          <div className="term__chips" aria-label="Quick commands">
            {CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                className="mono term__chip"
                onClick={() => {
                  run(c)
                  inputRef.current?.focus({ preventScroll: true })
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
