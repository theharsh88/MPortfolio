import type { CSSProperties, ReactNode } from "react"
import "./story.css"

export type StoryPage = { title: string; top: string; bottom: string; art: ReactNode }

const INK = "#0f0e11", PAPER = "#c9d9d9", MINT = "#85adad", RED = "#7a1f1f", LIGHT = "#e6f0ef", DEEP = "#4d6666"

/** Timing window inside a page: the element moves while the page progress goes from a to b. */
const k = (a: number, b: number, extra: Record<string, string | number> = {}) =>
  ({ "--a": a, "--b": b, ...extra }) as CSSProperties
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

const Txt = ({ x, y, size = 18, fill = INK, children, anchor = "middle" }: { x: number; y: number; size?: number; fill?: string; anchor?: "start" | "middle" | "end"; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={700} fontFamily='"IBM Plex Mono", monospace'>{children}</text>
)

const Person = ({ kick = false }: { kick?: boolean }) => (
  <g stroke={INK} strokeWidth="9" strokeLinecap="round" fill="none">
    <path className="leg-a" d="M0,-52 L-10,-26 L-16,0" />
    <path className={kick ? "k kick" : "leg-b"} style={kick ? k(0.16, 0.32) : undefined} d="M0,-52 L14,-26 L18,0" />
    <path d="M0,-52 L4,-100" strokeWidth="20" />
    <path d="M3,-92 L-24,-68 M5,-92 L30,-72" />
    <circle cx="6" cy="-122" r="17" fill={LIGHT} strokeWidth="5" />
    <path d="M-12,-124 C-10,-150 26,-148 24,-126 L10,-132 Z" fill={INK} strokeWidth="3" />
    <path d="M2,-104 L-34,-92 L-4,-96 Z" fill={RED} strokeWidth="3" />
  </g>
)

const Sketchbook = (
  <>
    <rect width="600" height="400" fill={PAPER} />
    <path d="M40,40 L300,54 L300,370 L40,350 Z M300,54 L560,40 L560,350 L300,370 Z" fill={LIGHT} stroke={INK} strokeWidth="5" />
    <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
      <path className="k draw" style={k(0, 0.25)} pathLength="1" d="M70,300 L140,190 L185,250 L225,150 L285,300 Z" />
      <path className="k draw" style={k(0.2, 0.4)} pathLength="1" d="M110,110 a32,32 0 1 0 0.1,0" />
      <path className="k draw" style={k(0.35, 0.6)} pathLength="1" d="M330,250 C340,110 520,110 530,250 C500,320 360,320 330,250" />
      <path className="k draw" style={k(0.55, 0.75)} pathLength="1" d="M365,215 q30,-30 60,0 M440,215 q30,-30 60,0 M395,275 q35,26 70,0" />
      <path className="k draw" style={k(0.7, 0.95)} pathLength="1" stroke={RED} strokeWidth="7" d="M80,335 C160,310 240,365 320,335 S 470,305 535,325" />
    </g>
    {range(7).map((i) => <rect key={i} className="k pop" style={k(0.3 + i * 0.07, 0.4 + i * 0.07)} x={80 + i * 66} y="362" width="34" height="26" fill={[INK, MINT, RED, DEEP][i % 4]} stroke={INK} strokeWidth="3" />)}
  </>
)

const Pitch = (
  <>
    <rect width="600" height="400" fill={LIGHT} />
    {range(40).map((i) => <line key={i} x1="600" y1="0" x2={-200 + i * 32} y2="400" stroke={INK} strokeWidth="1" opacity=".18" />)}
    <rect y="310" width="600" height="90" fill={MINT} stroke={INK} strokeWidth="5" />
    <g stroke={INK} fill="none">
      <path d="M455,310 V150 H580 V310" strokeWidth="8" />
      {range(7).map((i) => <path key={i} d={`M455,${170 + i * 22} H580 M${468 + i * 17},150 V310`} strokeWidth="1.5" />)}
    </g>
    <g transform="translate(110 318)"><Person kick /></g>
    <g className="k arc" style={k(0.28, 0.72, { "--dx": "370px", "--h": "170px" })}>
      <g transform="translate(150 296)">
        <g className="k spin" style={k(0.28, 0.72)}>
          <circle r="18" fill="#fff" stroke={INK} strokeWidth="5" />
          <path d="M0,-8 L8,-2 L5,8 L-5,8 L-8,-2 Z" fill={INK} />
        </g>
      </g>
    </g>
    <g className="k slam" style={k(0.72, 0.82, { "--cx": "300px", "--cy": "100px" })}>
      <path d="M180,100 L215,40 L250,80 L300,28 L345,80 L392,42 L420,100 L390,150 L300,132 L215,152 Z" fill={RED} stroke={INK} strokeWidth="6" />
      <Txt x={300} y={112} size={38} fill={LIGHT}>GOAL!</Txt>
    </g>
  </>
)

const Train = (
  <>
    <rect width="600" height="400" fill={INK} />
    {range(50).map((i) => <circle key={i} cx={(i * 137) % 600} cy={(i * 53) % 180} r={1 + (i % 3) * 0.6} fill={LIGHT} />)}
    <circle className="k slide" style={k(0, 1, { "--dx": "-160px" })} cx="500" cy="80" r="38" fill={LIGHT} />
    <path className="k slide" style={k(0, 1, { "--dx": "-240px" })} d="M0,300 L90,190 L190,280 L300,170 L420,290 L540,185 L660,280 L760,200 L900,300 Z" fill={DEEP} />
    <g className="k slide" style={k(0, 1, { "--dx": "-900px" })}>
      {range(10).map((i) => <path key={i} d={`M${120 + i * 160},340 V170 M${96 + i * 160},186 H${144 + i * 160}`} stroke={MINT} strokeWidth="5" />)}
    </g>
    <path d="M0,342 H600 M0,358 H600" stroke={LIGHT} strokeWidth="4" />
    <g className="k slide" style={k(0, 1, { "--dx": "330px" })}>
      <g className="bob" stroke={LIGHT} strokeWidth="4">
        <path d="M-20,250 H190 Q232,262 244,330 H-20 Z" fill={MINT} />
        {range(4).map((i) => <rect key={i} x={i * 44} y="266" width="30" height="28" fill={i === 2 ? PAPER : INK} />)}
        <path d="M-20,312 H236" stroke={RED} strokeWidth="9" />
        {[10, 70, 140, 200].map((x) => <circle key={x} cx={x} cy="336" r="13" fill={INK} />)}
      </g>
    </g>
    <g stroke={LIGHT} strokeWidth="3" fill={PAPER}>
      <rect x="24" y="24" width="150" height="36" /><rect x="420" y="360" width="160" height="32" />
    </g>
    <Txt x={99} y={48} size={16}>JAMSHEDPUR</Txt>
    <Txt x={500} y={382} size={16}>BHUBANESWAR</Txt>
  </>
)

const Houses = (
  <>
    <rect width="600" height="400" fill={PAPER} />
    {range(9).map((i) => <path key={i} d={`M0,${40 * i + 20} H600`} stroke={DEEP} strokeWidth=".7" opacity=".5" />)}
    {[70, 110, 90, 150, 130, 190, 170].map((h, i) => (
      <g key={i} className="k grow" style={k(i * 0.05, 0.25 + i * 0.05, { "--cy": "370px" })}>
        <path d={`M${30 + i * 80},370 V${370 - h} L${62 + i * 80},${340 - h} L${94 + i * 80},${370 - h} V370 Z`} fill={i % 2 ? MINT : DEEP} stroke={INK} strokeWidth="5" />
        <rect x={50 + i * 80} y={386 - h} width="24" height="22" fill={LIGHT} stroke={INK} strokeWidth="3" />
      </g>
    ))}
    {range(26).map((i) => <circle key={i} className="k pop" style={k(0.3 + i * 0.012, 0.4 + i * 0.012)} cx={40 + i * 21} cy={265 - i * 7.6 + ((i * 47) % 60) - 30} r="6" fill={INK} />)}
    <path className="k draw" style={k(0.6, 0.85)} pathLength="1" d="M30,275 C200,230 380,140 570,62" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" />
    <g className="k slam" style={k(0.82, 0.92, { "--cx": "130px", "--cy": "60px" })}>
      <rect x="28" y="32" width="220" height="58" fill={INK} />
      <Txt x={138} y={68} size={22} fill={LIGHT}>MAPE ≈ 0.187</Txt>
    </g>
  </>
)

const Funnel = (
  <>
    <rect width="600" height="400" fill={LIGHT} />
    <path d="M90,50 H510 L360,250 V350 H240 V250 Z" fill={PAPER} stroke={INK} strokeWidth="7" />
    <path d="M140,117 H460 M190,184 H410" stroke={INK} strokeWidth="3" strokeDasharray="10 8" />
    {range(34).map((i) => {
      const start = 120 + ((i * 89) % 360)
      const leaks = i % 3 !== 0
      return <circle key={i} className="k fall" r="9" cx={start} cy="30" fill={leaks ? RED : INK}
        style={k((i % 17) * 0.035, (i % 17) * 0.035 + 0.3, {
          "--dx": `${leaks ? (i % 2 ? 560 - start : 40 - start) : (300 - start) * 0.95}px`,
          "--dy": `${leaks ? 80 + (i % 3) * 70 : 300 + (i % 5) * 6}px`,
        })} />
    })}
    <Txt x={300} y={384} size={17}>who stays, who drops off</Txt>
  </>
)

const Ledger = (
  <>
    <rect width="600" height="400" fill={INK} />
    <g transform="translate(160 160) rotate(-90)" fill="none" strokeWidth="44">
      <circle r="80" stroke="#24202c" />
      {[[MINT, 0, 0.45], [RED, 0.45, 0.2], [DEEP, 0.65, 0.22], [LIGHT, 0.87, 0.13]].map(([c, from, len], i) => (
        <circle key={i} className="k sweep" r="80" pathLength="1" stroke={c as string} strokeDashoffset={-(from as number)} style={k(0.1 + i * 0.14, 0.3 + i * 0.14, { "--len": len as number })} />
      ))}
    </g>
    {["food", "travel", "books", "rent"].map((label, i) => (
      <g key={label} className="k enter" style={k(0.15 + i * 0.14, 0.3 + i * 0.14)}>
        <rect x="330" y={80 + i * 62} width="230" height="44" fill={PAPER} stroke={MINT} strokeWidth="3" />
        <rect x="344" y={92 + i * 62} width="20" height="20" fill={[MINT, RED, DEEP, LIGHT][i]} stroke={INK} strokeWidth="2" />
        <Txt x={380} y={108 + i * 62} anchor="start">{label}</Txt>
      </g>
    ))}
    {range(6).map((i) => <ellipse key={i} className="k drop" style={k(0.55 + i * 0.05, 0.7 + i * 0.05)} cx="160" cy={378 - i * 11} rx="44" ry="10" fill={MINT} stroke={LIGHT} strokeWidth="3" />)}
  </>
)

const GATES = ["lint", "test", "scan", "deploy"]
const Pipeline = (
  <>
    <rect width="600" height="400" fill={PAPER} />
    <rect y="270" width="600" height="34" fill={DEEP} stroke={INK} strokeWidth="5" />
    <g className="k slide" style={k(0, 1, { "--dx": "-600px" })}>
      {range(32).map((i) => <circle key={i} cx={i * 40 + 10} cy="287" r="10" fill={INK} />)}
    </g>
    {GATES.map((g, i) => (
      <g key={g}>
        <path d={`M${80 + i * 130},270 V130 H${170 + i * 130} V270`} fill="none" stroke={INK} strokeWidth="9" />
        <rect className="k pop" style={k(0.08 + i * 0.13, 0.14 + i * 0.13)} x={84 + i * 130} y="94" width="82" height="34" fill={INK} />
        <Txt x={125 + i * 130} y={117} size={16} fill={MINT}>{g} ✓</Txt>
      </g>
    ))}
    <g className="k slide" style={k(0, 0.55, { "--dx": "480px" })}>
      <g className="k slide" style={k(0.72, 0.95, { "--dx": "-260px" })}>
        <rect x="18" y="212" width="58" height="58" fill={MINT} stroke={INK} strokeWidth="6" />
        <path d="M18,212 L76,270 M76,212 L18,270" stroke={INK} strokeWidth="3" />
      </g>
    </g>
    <g className="k slam" style={k(0.58, 0.66, { "--cx": "480px", "--cy": "50px" })}>
      <path d="M390,20 H570 L585,50 L570,80 H390 L375,50 Z" fill={RED} stroke={INK} strokeWidth="5" />
      <Txt x={480} y={57} size={20} fill={LIGHT}>5xx ERRORS!</Txt>
    </g>
    <path className="k draw" style={k(0.7, 0.92)} pathLength="1" d="M520,322 C500,388 280,388 250,326" fill="none" stroke={RED} strokeWidth="9" strokeLinecap="round" />
    <path className="k pop" style={k(0.9, 0.95)} d="M232,340 L248,308 L272,336 Z" fill={RED} />
    <Txt x={130} y={368} size={22}>rollback</Txt>
  </>
)

const STAMPS = [
  ["IBM SkillsBuild", "web development", 150, 105, -8],
  ["Accenture", "job simulation · Forage", 440, 90, 6],
  ["JPMorgan Chase", "job simulation · Forage", 300, 205, -3],
  ["Pod.ai", "SQL vs NoSQL talk", 145, 305, 5],
  ["Tata Crucible", "quiz participant", 450, 310, -6],
] as const
const Stamps = (
  <>
    <rect width="600" height="400" fill="#24202c" />
    <rect x="22" y="22" width="556" height="356" fill={PAPER} stroke={INK} strokeWidth="6" />
    {STAMPS.map(([who, what, x, y, r], i) => (
      <g key={who} className="k slam" style={k(0.06 + i * 0.15, 0.16 + i * 0.15, { "--cx": `${x}px`, "--cy": `${y}px` })}>
        <g transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x - 120} y={y - 40} width="240" height="80" fill={LIGHT} stroke={i % 2 ? RED : INK} strokeWidth="6" />
          <Txt x={x} y={y - 3} size={21} fill={i % 2 ? RED : INK}>{who}</Txt>
          <Txt x={x} y={y + 23} size={13}>{what}</Txt>
        </g>
      </g>
    ))}
  </>
)

export const STORY: StoryPage[] = [
  { title: "The sketchbook", art: Sketchbook,
    top: "Before any code there was paper. Ten years of fine arts in all.",
    bottom: "A line, then a shape, then a face. I learned to keep going until it looked right." },
  { title: "The pitch", art: Pitch,
    top: "At DAV Public School in Jamshedpur, I played football for the school team.",
    bottom: "Read the field, pick the moment, commit to the kick." },
  { title: "The move", art: Train,
    top: "2023. School is done. Next stop: a B.Tech in Computer Science.",
    bottom: "New city, new campus, and a language called Python." },
  { title: "The first model", art: Houses,
    top: "2,919 houses. 13 features. One question: what is each one worth?",
    bottom: "I tried three models. The support vector machine came closest." },
  { title: "The leak", art: Funnel,
    top: "8,724 events from 1,800 users, and many of them never reach the end.",
    bottom: "SQL window functions show where they slip away, and who comes back." },
  { title: "The ledger", art: Ledger,
    top: "Where did the money go this month?",
    bottom: "I built a tracker with a MySQL heart to answer it, chart by chart." },
  { title: "The night shift", art: Pipeline,
    top: "TaskFlow. Every change has to get through the gates: lint, test, scan, deploy.",
    bottom: "When errors spike, the pipeline sends the release back by itself." },
  { title: "The stamps", art: Stamps,
    top: "Along the way I kept collecting courses, simulations and late evenings.",
    bottom: "Each one a stamp on the map. The last climb is just ahead." },
]
