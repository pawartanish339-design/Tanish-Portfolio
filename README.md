# Tanish Pawar — Portfolio

A frontend-only developer portfolio built with React, TypeScript and Vite.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Updating content

Projects and certificates live in `src/data.ts`. To add a certificate preview, place the original image or PDF in `public/certificates/` and add its path as `asset` (for example `/certificates/c-programming.pdf`). Add `verification` only when an official verification URL is available. The gallery automatically enables preview, open and download actions for entries with an asset. Do not add private or unverified materials.

A certificate can also be a grouped specialization: give it a `courses` array (one item per constituent course, each with its own optional `asset`). The gallery renders the parent credential with its courses listed inside one card and counts it as a single qualification, so a specialization and its component courses are never counted as unrelated entries. `public/certificates/README.md` lists the exact file names expected for the Machine Learning Specialization asset slots.

The contact section intentionally links to social profiles: no email address has been supplied. Theme preference is stored locally in the browser. No backend or analytics are used.

Featured project cards can optionally display a real screenshot: add an `image` path to a project in `src/data.ts` and place the image under `public/`. Until then, the visual area explicitly says that a screenshot is coming soon.
