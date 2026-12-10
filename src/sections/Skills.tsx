import { Cloud, Code2, Database, LayoutTemplate, Plug, Server, ShieldCheck, Video, Wrench, type LucideIcon } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const categories: { title: string; icon: LucideIcon; skills: string[] }[] = [
  { title: 'Programming Languages', icon: Code2, skills: ['Python', 'Go', 'TypeScript', 'JavaScript', 'C++ (17/20)', 'SQL', 'Bash', 'PowerShell'] },
  {
    title: 'Frontend & Mobile',
    icon: LayoutTemplate,
    skills: ['React', 'Vite', 'Tailwind CSS', 'Radix UI', 'TanStack Query', 'Zod', 'Vue.js', 'Quasar', 'Qt / QML', 'React Native', 'Expo'],
  },
  {
    title: 'Backend & APIs',
    icon: Server,
    skills: ['FastAPI', 'Django / DRF', 'NestJS', 'Express', 'Node.js', 'Pydantic', 'Prisma ORM', 'REST', 'WebSockets', 'OpenAPI', 'Celery', 'asio'],
  },
  { title: 'Databases & Messaging', icon: Database, skills: ['PostgreSQL', 'Supabase', 'Redis', 'SQLite', 'NATS', 'Protocol Buffers', 'MsgPack'] },
  {
    title: 'Security & Identity',
    icon: ShieldCheck,
    skills: ['JWT', 'OAuth 2.0', 'RBAC & dynamic ACLs', 'Refresh-token rotation', 'Signed URLs', 'Argon2 / bcrypt', 'TLS · mTLS · DTLS', 'SSH', 'WireGuard', 'OWASP remediation'],
  },
  {
    title: 'Video & AI',
    icon: Video,
    skills: ['MediaMTX', 'RTSP', 'HLS', 'WebRTC', 'FFmpeg', 'GStreamer', 'ONVIF', 'NVR / DVR', 'OpenCV', 'PyTorch', 'YOLO', 'OCR'],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    skills: ['Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins CI/CD', 'Nginx', 'AWS (S3, EC2)', 'DigitalOcean', 'Cloudflare Workers', 'systemd', 'Linux admin'],
  },
  {
    title: 'Developer Tools & Testing',
    icon: Wrench,
    skills: ['Git', 'CMake', 'vcpkg', 'PyInstaller', 'Expo EAS', 'MSI / DEB / RPM / PKG', 'pytest', 'Jest', 'Vitest', 'Playwright', 'ShellCheck', 'ESLint'],
  },
  {
    title: 'Integrations',
    icon: Plug,
    skills: ['Stripe', 'Twilio', 'Brevo', 'Nodemailer', 'Firebase Cloud Messaging', 'Sentry', 'OpenAI API', 'MaxMind GeoIP'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Skills" title="Tools I work with" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ title, icon: Icon, skills }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.07} className="card group p-6">
            <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl border border-line bg-gradient-to-br from-accent/20 to-accent2/10 text-accent transition-transform group-hover:scale-110">
              <Icon size={20} aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-white">{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-zinc-300">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
