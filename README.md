# Next.js Portfolio (Tailwind CSS)

A fast, responsive resume website built with **Next.js 14 (App Router)** and **Tailwind CSS**, using ES modules (`"type": "module"`).

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

## Customize (one file)

Everything on the page comes from `lib/data.js`:

- `profile`: name, intro, email, GitHub, LinkedIn (replace the two TODO values)
- `experience`, `education`, `skills`
- `projects`: add each project's `github` and `live` URL; the "Code" and "Live demo" links appear automatically once filled in

Colors and font are set in `tailwind.config.js` and `app/layout.js`.

## Structure

```
app/layout.js     page shell, font, SEO title and description
app/page.js       all sections
app/globals.css   Tailwind setup
lib/data.js       your content
```

## Deploy

Push to GitHub and import the repository on Vercel (free). No environment variables are needed.

## Why Next.js here

The page is server-rendered HTML, so it loads fast and search engines and recruiters' tools can read it. There is no backend to run.
