// Build-time snapshot of public repos, written to public/repos.json.
// The site still fetches live data in the browser; this file is only a fallback
// for visitors who are rate-limited or can't reach api.github.com.
// In GitHub Actions, GITHUB_TOKEN raises the limit. The token is used only here,
// at build time, and never shipped to the browser.
import { writeFile } from 'node:fs/promises'

const user = process.env.GH_USER || 'mubashir-devs'
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const keep = ['id', 'name', 'description', 'html_url', 'homepage', 'language', 'stargazers_count', 'forks_count', 'created_at', 'updated_at', 'pushed_at', 'topics', 'fork', 'archived']

try {
  const repos = []
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100&page=${page}`, { headers })
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
    const batch = await res.json()
    repos.push(...batch.map((r) => Object.fromEntries(keep.map((k) => [k, r[k]]))))
    if (batch.length < 100) break
  }
  await writeFile('public/repos.json', JSON.stringify(repos))
  console.log(`Saved ${repos.length} repos to public/repos.json`)
} catch (err) {
  // Never fail the build over the snapshot; the live fetch still works.
  console.warn(`Repo snapshot skipped: ${err.message}`)
}
