# manasvi-portfolio

Personal folio of Manasvi Mathur — cs student, photographer.

Built with [Next.js](https://nextjs.org/) (App Router) + React 19. Deployed on Vercel.

## local dev

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## structure

- `app/page.js` — root client component, holds lightbox state
- `app/layout.js` — html shell, fonts, metadata
- `app/globals.css` — all styles
- `app/components/` — Hero, About, Projects (interactive shell), Experience, Gallery, Lightbox, Contact
- `public/photos/` — gallery images
- `scripts/` — dev helpers (contact-sheet generators)
