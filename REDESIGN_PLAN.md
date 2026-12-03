# NovaCore hub redesign plan

## Stack

The implementation uses plain static HTML, compiled vanilla CSS and small vanilla JavaScript. This is the lowest-maintenance option for the existing static host and keeps the JavaScript small. React and Shadcn-style components are not used because they would add framework overhead and conflict with the static-only performance target.

## Hosting

The README describes generic static hosting and the repository includes Netlify-style conventions. Use Netlify `_redirects` or host `_redirects` with the same static output. Clean routes are represented as directories containing `index.html`.

## UI skill recommendation

The local UI skill recommended a precise, dark-first developer interface with strong contrast, minimal glow, 300 to 450 ms motion and 8px spacing. The prompt wins where recommendations conflict: NovaCore keeps a navy base, light and dark themes, blue and teal pillars, and Inter-style plain typography instead of the generated green accent.
