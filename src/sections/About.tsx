import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const stats = [
  ['5+', 'Years building secure, distributed systems'],
  ['7', 'Repositories in a security remediation I led'],
  ['2×', 'Annual Best Performer (2024, 2025)'],
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="About" title="Engineering across the whole stack" />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-zinc-400">
          <p>
            I'm a Senior Software Engineer with 5+ years building secure, distributed systems across remote-access, Zero Trust security and AI video-surveillance products. I work end to end: Python
            (FastAPI, Django), Go, Node.js (NestJS) and C++ backends; React, Vue.js and React Native front ends; edge devices and cross-platform agents; and Docker, GitHub Actions and Jenkins delivery.
          </p>
          <p>
            I started at Ebryx on cross-platform C++ endpoint agents for a Zero Trust Network Access platform — secure networking, device posture, auto-update and Wake-on-LAN — and grew into leading
            design discussions, code reviews and mentoring. At Gigalabs I own a reverse SSH tunnel feature for a remote monitoring and management platform, and led security remediation and edge-device work
            across a multi-repository AI video-surveillance platform.
          </p>
          <p>
            Outside work I build open-source tools — from a FastAPI e-commerce API to a Qt peer-to-peer file sync app — and I'm available for freelance work on Upwork.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="grid gap-4 self-start">
          {stats.map(([value, label]) => (
            <div key={label} className="card flex items-center gap-5 p-5">
              <span className="text-gradient min-w-12 text-4xl font-bold">{value}</span>
              <span className="text-sm text-zinc-400">{label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
