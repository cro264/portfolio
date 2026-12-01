# Caitlin Odulio — Portfolio

Personal portfolio built with [Astro](https://astro.build).

## Setup

```bash
npm install
npm run dev        # → http://localhost:4321
npm run build      # → ./dist/
```

## Adding your profile photo

1. Drop your photo file into the `public/` folder
   - Example: `public/profile.jpg`
   - Aim for a square crop, at least 400×400px
   - jpg, png, or webp all work

2. Open `src/pages/index.astro`

3. Find the comment block that starts with `<!-- PROFILE PHOTO` and uncomment the `<img>` tag:
   ```html
   <img
     src="/profile.jpg"
     alt="Caitlin Odulio"
     class="profile-photo"
   />
   ```
   Update `profile.jpg` to match whatever you named your file.

4. The photo appears as a circle above your name on desktop and mobile.

## File structure

```
public/
  profile.jpg        ← your photo goes here
src/
  layouts/
    Layout.astro     ← nav, footer, global styles
  pages/
    index.astro      ← About + Skills (home)
    research.astro   ← Research projects
    experience.astro ← Work + Education
    contact.astro    ← Contact info
```

## Colors

All colors are CSS variables in `src/layouts/Layout.astro` under `:root`.
Main accent is `--accent: #C4799A` (dusty rose).

## Deploy to Vercel

1. Push to a GitHub repo
2. Import at vercel.com → auto-detects Astro → Deploy
3. Add your `.dev` or `.io` domain in Settings → Domains
