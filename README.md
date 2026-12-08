# NovaCore hub website

Static site for NovaCore Solutions and NovaCore Academy. Astro generates static pages; React islands power the menus, AI tabs, industry filters and contact form. Tailwind CSS is compiled at build time.

## Local development

Requirements: Node.js and npm.

```powershell
npm install
npm run dev
```

Open the local URL printed by Astro. Build and preview the static output with:

```powershell
npm run build
npm run preview
```

## Netlify deployment

`netlify.toml` runs `npm run build` and publishes `dist/`. The site has no server runtime. Static routes are generated with trailing slashes; `public/_redirects` handles legacy routes.

## Images and content

Run `npm run images` to create the optimized founder portrait and brand assets in `public/images/`. Source-image descriptions, sizes and planned actions are in `images/INVENTORY.md`. Owner confirmations and launch requirements are in `TODO.md`; SEO query targets are in `content/seo-plan.md`.

The contact form uses the existing Formspree endpoint, Google Analytics 4 and iubenda consent scripts. Test these integrations on the deployed site before launch.
