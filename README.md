# Portfolio (Next.js 15) with admin panel
npm install && npm run dev      -> http://localhost:3000  (admin: /admin, dev password "admin", saves to data/portfolio.json)

Production (Vercel): import the repo, then set the 5 variables from .env.example.
Admin edits are committed to data/portfolio.json via the GitHub API; the host redeploys automatically.
Without ADMIN_PASSWORD and SESSION_SECRET in production, login is refused.
Sections (including the optional "Ask my portfolio" terminal) are switched on and off under "sections" in the admin.
Photo and resume: /admin > profile. Photo is cropped square (public/photo.jpg); resume is a PDF up to 4 MB (public/resume.pdf). Then Save & publish.
Achievements: add them in /admin > achievements; they appear in the Background timeline once filled.
Themes: 15 presets in data/themes.ts. Admin > theme tab to switch or customize colors.

Sora, Manrope, and JetBrains Mono are self-hosted in `app/fonts` so builds do not contact Google Fonts. The WOFF2 files were converted from the [Google Fonts source files](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl), and each font's license is included alongside it.
