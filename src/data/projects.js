/* ──────────────────────────────────────────────────────────────
   PROJECTS — edit freely.
   `shot`   a real screenshot in /public/shots (shown in a browser frame)
   `mockup` fallback illustrated visual when there's no screenshot:
            'stock' | 'mime' | 'eventverse' | 'placeholder'
   `theme`  picks the section colour: 'ink' | 'paper' | 'signal'
   Set `placeholder: true` for projects whose details are not written yet.
   ────────────────────────────────────────────────────────────── */

const GH = 'https://github.com/ShrutiGautam27'

export const projects = [
  {
    id: 'chiktsa',
    index: '01',
    name: 'Chiktsa',
    kicker: 'Elderly-care coordination · Full-stack · Newest',
    theme: 'paper',
    mockup: 'placeholder',
    shot: './shots/chiktsa.jpg',
    shotUrl: 'carehub-ai-gamma.vercel.app',
    scribble: 'my biggest build yet',
    status: 'Live demo',
    description: 'An elderly-care platform that connects seniors, families and caregivers in one secure space.',
    problem: 'Care tasks slip through the cracks when many people share them — Chiktsa spots those gaps early.',
    features: [
      'Multiple households with roles and permissions',
      'Care-gap detection and medication tracking',
      'Simple Senior Mode with large text and read-aloud',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Firebase', 'Gemini API'],
    note: 'Demo data resets periodically.',
    links: {
      live: 'https://carehub-ai-gamma.vercel.app',
      github: `${GH}/chiktsa`,
    },
  },
  {
    id: 'stocksphere',
    index: '02',
    name: 'StockSphereS',
    kicker: 'AI-powered trading education & simulation',
    theme: 'ink',
    mockup: 'stock',
    shot: './shots/stocksphere.jpg',
    shotUrl: 'shrutigautam27.github.io/StockSphereS',
    scribble: 'it’s live — go try it!',
    description: 'An AI-powered platform to learn the stock market and practise trading with virtual money.',
    problem: 'Beginners shouldn’t have to risk real money to learn.',
    features: [
      'Risk-free virtual trading',
      'Lessons on core market concepts',
      'Risk-management and discipline practice',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    links: {
      live: 'https://shrutigautam27.github.io/StockSphereS/',
      github: `${GH}/StockSphereS`,
    },
  },
  {
    id: 'mime',
    index: '03',
    name: 'MIME.ai',
    kicker: 'Accessibility · Text, audio & video → ASL gloss',
    theme: 'paper',
    mockup: 'mime',
    shot: './shots/mime-output.jpg',
    shotUrl: 'mime-ai-7vxu.vercel.app',
    shotNote: 'text → 3D sign viewer',
    scribble: 'type a word, watch it sign',
    status: 'Live',
    badge: 'Built at HackHelix 2026 · Thapar',
    description: 'Converts text, audio and video into ASL gloss, with a 3D hand viewer that shows the signs.',
    problem: 'Most digital content assumes everyone can hear.',
    features: [
      'Text, audio and video → ASL gloss',
      'Any-language input and live speech-to-text',
      '3D sign viewer built with Three.js',
    ],
    stack: ['Next.js', 'React', 'Three.js', 'Django REST', 'AssemblyAI'],
    links: {
      live: 'https://mime-ai-7vxu.vercel.app/',
      github: `${GH}/MIME.ai`,
    },
  },
  {
    id: 'eventverse',
    index: '04',
    name: 'EventVerse',
    kicker: 'Event discovery & booking · Chandigarh Tricity',
    theme: 'signal',
    mockup: 'eventverse',
    shot: './shots/eventverse.jpg',
    shotUrl: 'EventVerse — Discover',
    shotNote: 'running locally',
    scribble: 'pick a seat, any seat!',
    description: 'Find events around Chandigarh, pick your seats and get a digital pass.',
    problem: 'Local events are scattered across posters and social feeds.',
    features: [
      'Search and filter events by category and date',
      'Seat selection with digital passes',
      'Weather calendar and venue map',
    ],
    stack: ['React', 'Redux Toolkit', 'Leaflet', 'Vitest'],
    note: 'Front-end demo — data stays in your browser.',
    links: {
      github: `${GH}/EventVerse`,
    },
  },
  {
    id: 'ecotrack',
    index: '05',
    name: 'EcoTrack',
    kicker: 'Personal carbon tracking · India edition',
    theme: 'ink',
    mockup: 'placeholder',
    shot: './shots/ecotrack.jpg',
    shotUrl: 'shrutigautam27.github.io/EcoTrack',
    shotNote: 'live, with sample data',
    status: 'Live',
    scribble: 'small choices, big impact',
    description: 'Tracks your daily carbon footprint using India-specific emission data.',
    problem: 'Most carbon calculators use Western averages that don’t fit Indian life.',
    features: [
      'One-tap logging across 5 sectors',
      'Charts, trends and a “what if” simulator',
      'Eco-missions with streaks and badges',
    ],
    stack: ['JavaScript', 'Chart.js', 'HTML5', 'CSS3'],
    links: {
      live: 'https://shrutigautam27.github.io/EcoTrack/',
      github: `${GH}/EcoTrack`,
    },
  },
]

/* Future projects / experiments — shown in the expandable archive.
   Add an entry here and it appears automatically. */
export const archive = [
  {
    name: 'Development experiments',
    year: '—',
    type: 'Ongoing',
    description:
      'Smaller builds, practice problems and experiments live on GitHub while they grow into full projects.',
    stack: [],
    link: GH,
  },
]
