# Harsh Singh: portfolio

React + TypeScript + Tailwind CSS v4, shadcn folder layout.

```bash
npm install
npm run dev      # local development
npm run build    # one self-contained dist/index.html
```

Deploy: import the folder into Vercel or Netlify (build command `npm run build`, output `dist`).

## Where things are
| Path | What it holds |
|---|---|
| `src/story.tsx`, `src/story.css` | The middle chapters: captions, art and motion |
| `src/data.ts` | Profile, skills, projects, education, certifications |
| `src/App.tsx` | Page layout, comic captions, dock and footer settings |
| `src/logos.ts` | Marquee logos |
| `src/components/ui/` | Your four components |
| `src/assets/comic/` | Comic panels (`art/draw.py` regenerates them; needs Python, Pillow, Playwright) |
| `src/index.css` | Mint Slate theme tokens |

`components/ui` is where the shadcn CLI puts components and what the `@/components/ui/...`
imports expect, so keep that folder. `components.json` is already set up:
`npx shadcn@latest add button` will work. In a new project the equivalent setup is
`npx shadcn@latest init` with TypeScript and Tailwind enabled.

## Changes made to the supplied components
- **Comic:** palette, font, original artwork (`images` prop), square corners, page keeps scrolling after the last panel, subtitle text, extra chapters (`pages` prop) and a "Skip story" link.
- **Dock:** theme colours, square corners, accessible labels, external links open in a new tab.
- **Marquee:** larger logos.
- **Footer:** unchanged; configured through props.
