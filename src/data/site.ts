/**
 * Single source of truth for personal details and site configuration.
 * Edit this file to change anything about you — no component edits needed.
 */
export const site = {
  name: 'Mubashir Ali',
  title: 'Senior Software Engineer',
  location: 'Lahore, Pakistan',
  email: 'mubashir.devs@gmail.com',
  github: 'https://github.com/mubashir-devs',
  linkedin: 'https://www.linkedin.com/in/mubashirdevs/',
  upwork: 'https://www.upwork.com/freelancers/mubashirdevs',
  url: 'https://mubashir-devs.github.io/',
  resume: '/Mubashir_Ali.pdf',
  headline: 'I build secure, distributed systems — from backend services and edge devices to the interfaces people use.',
  intro:
    '5+ years across remote-access, Zero Trust security and AI video-surveillance products. Python, Go, Node.js and C++ backends; React, Vue.js and React Native front ends; Docker, GitHub Actions and Jenkins delivery.',
  // Optional: paste a Formspree (https://formspree.io) endpoint to make the contact form deliver
  // messages directly. Leave empty to fall back to opening the visitor's email client.
  formEndpoint: '',
}

export const github = {
  username: 'mubashir-devs',
  /** Repository names that should never appear on the site. */
  excludeRepos: ['mubashir-devs', 'mubashir-devs.github.io'] as string[],
  /** Hide forked repositories. */
  excludeForks: true,
  /** Hide archived repositories. */
  excludeArchived: false,
  /** Repos with this topic are pinned first and badged "Featured". */
  featuredTopic: 'portfolio-featured',
  /** Repos with this topic are never shown. */
  hiddenTopic: 'portfolio-hidden',
  /** How long (ms) cached API responses are served without re-checking GitHub. */
  cacheTtlMs: 30 * 60 * 1000,
  /**
   * Shown when a repo has no description on GitHub. Setting the description on GitHub
   * (repo → ⚙ About) always takes precedence. Keys are repo names, case-insensitive.
   */
  descriptionFallbacks: {
    ShopSphere:
      'E-commerce REST API (FastAPI, PostgreSQL, Redis, Celery, Stripe) with rotating refresh tokens and reuse detection, Argon2id hashing, row-locked inventory reservations, idempotent checkout and signed payment webhooks.',
    LanSync:
      'Peer-to-peer LAN file sync in C++ and Qt 6 / QML with mutual-TLS pairing (TLS 1.3), version vectors, chunked resumable transfers, SHA-256 verification and conflict handling.',
    WakePilot:
      'Single-binary Wake-on-LAN manager in Go with a REST API, embedded React dashboard, SQLite storage, subnet-aware broadcast resolution and availability monitoring.',
    'linux-server-monitor':
      'Server health monitoring in Bash with systemd and cron: deduplicated email and webhook alerts, TXT/HTML/CSV reports and verified rotated backups. 157 tests, ShellCheck clean.',
  } as Record<string, string>,
}
