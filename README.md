# D Kaushick Vijay — Personal Portfolio

A premium, futuristic personal portfolio for **D Kaushick Vijay**, AI & Data Science student at KPR Institute of Engineering and Technology.

Built with React, Vite, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

---

## 1. Quick start

Requirements: **Node.js 18+** or **Bun**.

```bash
# install dependencies
bun install          # or: npm install

# start the development server
bun run dev          # or: npm run dev
# open http://127.0.0.1:5173

# type check (run before every build)
bun run typecheck    # or: npm run typecheck

# production build
bun run build        # or: npm run build

# preview the production build
bun run preview      # or: npm run preview
# open http://127.0.0.1:4173
```

On this computer Node.js is not installed, so Bun was used. The project was type-checked and built with Bun. The `build` script runs `bun x vite build` because plain `vite build` inside a Bun script failed on this Windows machine; run `bun run typecheck` and then `bun run build` before deploying. On a host that uses Node.js instead of Bun (for example Vercel), set the build command to `npx vite build` or keep `bun run build` where Bun is available.

---

## 2. Folder structure

```text
.
├── index.html                    SEO, Open Graph, favicon, JSON-LD
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg              Social sharing image
│   ├── resume.pdf                ← add your resume here (optional)
│   └── assets/
│       ├── profile.jpg           ← your photo (optional)
│       ├── projects/             ← project images (optional)
│       ├── certificates/         ← certificate images (optional)
│       └── achievements/         ← event photos (optional)
├── src/
│   ├── App.tsx                   Page composition
│   ├── main.tsx                  Entry point + fonts
│   ├── components/               Navbar, Background, Modal, Preloader, cards, icons
│   ├── data/                     ALL editable content lives here
│   │   ├── profile.ts            Name, bio, links, photo, resume, goals, languages
│   │   ├── education.ts          Education timeline
│   │   ├── skills.ts             Skill groups and levels
│   │   ├── projects.ts           Projects and case-study details
│   │   ├── certifications.ts     Certificate gallery
│   │   └── learning.ts           Current + future learning roadmap
│   ├── hooks/                    Theme, active section, reduced motion
│   ├── sections/                 One file per page section
│   └── styles/index.css          Design tokens (dark/light), utilities, animations
├── .env.example                  Contact form endpoint template
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

Every section reads from `src/data/`. You can update content without touching the UI code.

---

## 3. Replace the placeholders

Nothing was invented. Unknown information is shown as a clearly marked **"To be added"** placeholder.

| Placeholder | Where to edit |
| --- | --- |
| Profile photo | Put `profile.jpg` in `public/assets/`, then set `profilePhoto: '/assets/profile.jpg'` in `src/data/profile.ts` |
| Resume | Put `resume.pdf` in `public/`, then set `resumeUrl: '/resume.pdf'` in `src/data/profile.ts` |
| Project image | Put the image in `public/assets/projects/`, then set `image: '/assets/projects/sos.jpg'` in `src/data/projects.ts` |
| Project GitHub / demo links | Set `githubUrl` and `demoUrl` in `src/data/projects.ts`. When set, the disabled placeholder buttons become real links |
| Project missing details | Replace placeholder blocks in `details` in `src/data/projects.ts` and remove `placeholder: true` |
| Certificate image | Put the image in `public/assets/certificates/`, then set `image` in `src/data/certifications.ts` |
| Certificate title, date, category, verification URL | Fill `title`, `date`, `category`, `verificationUrl` in `src/data/certifications.ts`. Remove `titleIsPlaceholder` from the AHA entry once the exact title is confirmed |
| Admission year / graduation year | Fill `admissionYear` and `graduationYear` in `src/data/education.ts` |
| Previous education | Replace the `previous` item in `src/data/education.ts` |
| Achievement year, event name, photos | Edit `achievement` in `src/data/profile.ts` (`year`, `event`, `photos: [...]`) |
| GitHub | Set `githubUsername` and `githubUrl` in `src/data/profile.ts` |
| Languages | Add `{ name: 'English', level: 'Fluent' }` items to `languages` in `src/data/profile.ts` |
| Skill levels | Edit the `level` value (`Beginner`, `Learning`, `Intermediate`) in `src/data/skills.ts`. Add skills by adding objects to a group's `skills` array |

### Adding a new project

Append an object to `projects` in `src/data/projects.ts`:

```ts
{
  id: 'my-project',
  number: '03',
  title: 'My Project',
  shortTitle: 'My Project',
  summary: 'One or two clear sentences.',
  tags: ['Tag 1', 'Tag 2'],
  motif: 'sos',            // placeholder artwork style until you add an image
  image: '',               // or '/assets/projects/my-project.jpg'
  githubUrl: '',
  demoUrl: '',
  details: [
    { label: 'Problem Statement', text: '...' },
    { label: 'My Contribution', text: '...', placeholder: true }, // dashed "To be added" block
  ],
}
```

### Adding a new certificate

Append an object to `certifications` in `src/data/certifications.ts`:

```ts
{
  id: 'new-cert',
  organization: 'Organization',
  mark: 'OR',              // short label used on the placeholder artwork
  title: 'Actual certificate title',
  date: 'Month Year',
  category: 'Category',
  verificationUrl: 'https://...',
  image: '/assets/certificates/new-cert.jpg',
}
```

The category filter is generated automatically from the data.

---

## 4. GitHub section

1. Open `src/data/profile.ts`.
2. Set `githubUsername: 'your-username'` and `githubUrl: 'https://github.com/your-username'`.
3. Rebuild or let the dev server reload.

Until then, the section shows a designed "coming soon" state. After setup it loads **real** public data from the GitHub REST API: profile, public repositories, language share across repositories, and recent public activity. If GitHub rate-limits the browser request, the section shows an honest message and a direct profile link.

---

## 5. Contact form (real submission)

The form is already wired to send real `POST` requests. It does **not** show a fake success message.

1. Create a free form at [Formspree](https://formspree.io/register) and connect it to `kaushickvijay456@gmail.com`.
2. Copy `.env.example` to `.env`.
3. Set the endpoint:

   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```

4. Restart the dev server (`bun run dev`) or rebuild (`bun run build`).

For Netlify or Vercel, add `VITE_FORMSPREE_ENDPOINT` as an environment variable in the project settings, then redeploy.

- Success is shown **only** when the service returns a successful response.
- If the endpoint is missing, the visitor sees: "The form is not connected yet", and gets a working "Email me directly" button that opens their mail app with the message filled in.
- Never put private API keys, SMTP passwords or secrets in `VITE_*` variables. Everything in a Vite frontend is public. The Formspree endpoint is a public form ID and is safe to expose.

---

## 6. Deployment

This repository was not deployed. Use any static host.

**Vercel**

- Import the folder or Git repository.
- Framework preset: Vite. Build command: `npx tsc --noEmit && npx vite build` (or `bun run typecheck && bun run build` if Bun is enabled). Output directory: `dist`.
- Add `VITE_FORMSPREE_ENDPOINT` in Settings → Environment Variables (if the form is configured).

**Netlify**

- Build command: `npx tsc --noEmit && npx vite build` (or `bun run typecheck && bun run build` if Bun is enabled). Publish directory: `dist`.
- Add the same environment variable in Site configuration.

**Custom domain (`kaushickvijay.com`)**

- Add the domain in the host's domain settings and follow its DNS instructions (usually an `A` record for the root and a `CNAME` for `www`).
- Update the URLs in `index.html` if the final domain changes. `canonical` and Open Graph URLs already use `https://kaushickvijay.com/`.
- `og-image.jpg` is already in `public/` and linked in the meta tags.

---

## 7. Manual testing checklist

- [ ] Open the site: preloader fades, hero typing cycles through the four roles.
- [ ] Use each navbar link: page scrolls smoothly and the active pill follows.
- [ ] Toggle the theme: all sections stay readable in light and dark mode; the choice persists after reload.
- [ ] Open the mobile menu (below 1280 px wide): it closes on link click and Escape.
- [ ] Click "View Details" on each project: dialog opens, Escape and the backdrop close it, focus returns to the button.
- [ ] Click a certificate card: preview opens; filter buttons narrow the gallery.
- [ ] Click the Resume button: it shows an honest "not uploaded yet" notice until `resumeUrl` is set.
- [ ] Try the contact form with empty or invalid fields: inline errors appear. Submit without the endpoint: a "not connected yet" notice with a working direct-email link appears.
- [ ] Submit after configuring Formspree: the success notice appears only on a real success response.
- [ ] Enable "Reduce motion" in the operating system: the particle network becomes static and motion is removed.
- [ ] Check at desktop, tablet and mobile widths: no horizontal overflow.

---

## 8. Privacy and honesty notes

- No fake statistics, skill percentages, certificate credentials or project specifications are present.
- Skill levels are self-assessed labels only.
- Learning progress is shown as "Exploring now" or "Planned", never as a percentage.
- GitHub data is fetched only when a username is configured.
- The Open Graph image is an abstract brand graphic without text; social platforms overlay the title and description from the meta tags.
