import fs from 'node:fs/promises'
import path from 'node:path'

export function ghConf() {
  const token = process.env.GITHUB_TOKEN, repo = process.env.GITHUB_REPO
  if (!token || !repo) return null
  return {
    repo,
    branch: process.env.GITHUB_BRANCH || 'main',
    h: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
  }
}

/** Saves a file to the repo via the GitHub API (production) or to disk (local dev). */
export async function saveFile(file: string, buf: Buffer, message: string): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  const g = ghConf()
  if (g) {
    const url = `https://api.github.com/repos/${g.repo}/contents/${file}`
    const cur = await fetch(`${url}?ref=${g.branch}`, { headers: g.h, cache: 'no-store' }), sha = cur.ok ? (await cur.json()).sha : undefined
    const put = await fetch(url, { method: 'PUT', headers: g.h, body: JSON.stringify({ message, content: buf.toString('base64'), branch: g.branch, sha }) })
    return put.ok ? { ok: true } : { ok: false, error: `GitHub rejected the upload (${put.status}). Check the token's access to the repo.`, status: 502 }
  }
  if (process.env.NODE_ENV === 'production') return { ok: false, error: 'Storage not configured. Set GITHUB_TOKEN and GITHUB_REPO.', status: 500 }
  await fs.mkdir(path.join(process.cwd(), 'public'), { recursive: true }); await fs.writeFile(path.join(process.cwd(), file), buf)
  return { ok: true }
}