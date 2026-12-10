import { Award, Briefcase, GraduationCap, type LucideIcon } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

interface Group {
  heading?: string
  points: string[]
}

interface Item {
  icon: LucideIcon
  role: string
  org: string
  meta?: string
  groups: Group[]
}

const items: Item[] = [
  {
    icon: Briefcase,
    role: 'Senior Software Engineer',
    org: 'Gigalabs (Pvt.) Ltd., Lahore',
    groups: [
      {
        heading: 'RMM platform — reverse SSH tunnel feature',
        points: [
          'Primary technical owner across the stack: Django REST backend, Go endpoint agent, Go tunnel server, Vue.js / Quasar web UI and documentation site.',
          'Designed the architecture giving users RDP, SSH, VNC and custom TCP access to managed machines without exposing inbound ports.',
          'Built SSH-over-WebSocket transport, JWT-authenticated agent connections, dynamic ACL and role-based enforcement, and secure session management.',
          'Integrated NATS messaging for tunnel lifecycle management, with reconnection, fault-recovery and agent/server state synchronization.',
        ],
      },
      {
        heading: 'AI video-surveillance platform — security, edge devices and recorders',
        points: [
          'Led a security remediation effort across seven repositories: FastAPI and NestJS APIs, orchestrator, AI inference service, React web app, React Native mobile app and Python edge agent.',
          'Fixed auth flaws (secure-by-default routes, server-side sessions with refresh-token reuse detection, organization-scoped access) and closed data-exposure risks such as path traversal, credential leaks and permissive CORS.',
          'Built headless edge-box integration: encrypted device auth, ONVIF/LAN camera discovery, HTTPS video ingest when RTSP is blocked, and encrypted camera backup/restore.',
          'Delivered multi-channel NVR/DVR recorder support, offline/back-online alerts via email and push, and WireGuard VPN tunnel recovery.',
        ],
      },
    ],
  },
  {
    icon: Briefcase,
    role: 'Senior Software Engineer',
    org: 'Ebryx (Pvt.) Ltd., Lahore',
    groups: [
      {
        points: [
          'Led development of endpoint security capabilities for a Zero Trust Network Access platform on Windows, Linux and macOS.',
          'Delivered authentication, onboarding and identity features, including Google Authentication, against a cloud control plane.',
          'Designed and implemented auto-update infrastructure and built a native Wake-on-LAN feature from scratch.',
          'Led design discussions and code reviews, mentored engineers, and acted as technical liaison between QA, DevOps and Product.',
        ],
      },
    ],
  },
  {
    icon: Briefcase,
    role: 'Software Engineer',
    org: 'Ebryx (Pvt.) Ltd., Lahore',
    groups: [
      {
        points: [
          'Developed cross-platform C++ endpoint agent components: process monitoring, device inventory, device posture validation and firewall-based policy enforcement.',
          'Built secure networking with SSL/TLS, mTLS, DTLS and custom TCP/UDP protocols (asio); applied thread-safe designs and load testing to remove throughput bottlenecks.',
          'Maintained CMake, QMake, Make and MSBuild builds with vcpkg; set up Jenkins pipelines producing MSI, DEB, RPM and PKG installers.',
        ],
      },
    ],
  },
  {
    icon: GraduationCap,
    role: 'B.S. Computer Science',
    org: 'University of Engineering and Technology (UET), Lahore',
    meta: '09/2018 – 08/2022 · CGPA 3.313 / 4.0',
    groups: [],
  },
  {
    icon: Award,
    role: 'Certifications & Honors',
    org: 'Recognition',
    groups: [
      {
        points: [
          'Annual Best Performer (2025, 2024); Quarterly Best Performer (2023); Quarterly Performer (2022).',
          'AI Fluency Framework & Foundations — Certificate of Completion.',
        ],
      },
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Experience" title="Where I've worked and studied" />
      <ol className="relative ml-5 border-l border-line">
        {items.map(({ icon: Icon, role, org, meta, groups }, i) => (
          <li key={role + org}>
            <Reveal delay={i * 0.04} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[21px] top-0 grid h-10 w-10 place-items-center rounded-full border border-line bg-panel text-accent">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-white">{role}</h3>
                <p className="mt-0.5 text-sm text-accent">{org}</p>
                {meta && <p className="mt-1 font-mono text-xs text-zinc-500">{meta}</p>}
                {groups.map((g, gi) => (
                  <div key={gi} className="mt-4">
                    {g.heading && <h4 className="mb-2 text-sm font-medium text-zinc-200">{g.heading}</h4>}
                    <ul className="space-y-2 text-sm leading-relaxed text-zinc-400">
                      {g.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" aria-hidden="true" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
