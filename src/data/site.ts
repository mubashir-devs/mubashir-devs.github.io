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
   * Optional text shown only when a repo has no description on GitHub, e.g.
   * { MyRepo: 'Short summary' }. Prefer setting the description on GitHub (repo → ⚙ About),
   * which always takes precedence. Keys are repo names, case-insensitive.
   */
  descriptionFallbacks: {} as Record<string, string>,
}
