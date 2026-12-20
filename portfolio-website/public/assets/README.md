# Asset folder

Put your own files here and link them from `src/data/`:

- `profile.jpg` → `profilePhoto: '/assets/profile.jpg'` in `src/data/profile.ts`
- `projects/<name>.jpg` → `image: '/assets/projects/<name>.jpg'` in `src/data/projects.ts`
- `certificates/<name>.jpg` → `image: '/assets/certificates/<name>.jpg'` in `src/data/certifications.ts`
- `achievements/event-1.jpg` → `photos` in `src/data/profile.ts`

The resume PDF goes in `public/resume.pdf` (not inside this folder), then set `resumeUrl: '/resume.pdf'`.

Recommended image sizes:
- Profile photo: 800 × 1000 px (4:5), JPG or WebP, under 400 KB
- Project cover: 1600 × 1000 px (16:10)
- Certificate preview: 1600 × 1000 px (16:10)
- Event photos: 1600 × 1000 px or square
