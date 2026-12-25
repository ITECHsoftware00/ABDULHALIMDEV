# Abdulhalim Oladimeji

**Backend & Full-Stack Developer Portfolio**

A personal portfolio showcasing selected projects, technical experience, and ways to connect. Built with Next.js, React, and TypeScript.

## Experience

- Sequential loading introduction and animated headings
- Auto-playing project showcase with keyboard navigation and manual playback controls
- Light and dark themes with reduced-motion support
- Contact section with email copying and LinkedIn and GitHub links
- Responsive layouts, smooth scrolling, and interactive visual effects

## Technology

| Area | Tools |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Styling | Tailwind CSS, CSS |
| Motion | Framer Motion, Lenis |
| Testing | Vitest, React Testing Library |

## Getting started

Use Node.js and pnpm to install and run the project.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm test --run` | Run the test suite once |
| `pnpm exec tsc --noEmit` | Check TypeScript |

## Project structure

```text
app/                 Next.js routes, layout, and global styles
components/
  layout/            Navigation, footer, theme, and introduction
  motion/            Scrolling and reveal utilities
  sections/          Hero, about, work, and contact
  ui/                Reusable interface components
lib/
  content.ts         Portfolio details and project content
  fonts.ts           Font definitions
  utils.ts           Shared utilities
public/              Images and other static assets
tests/               Component and content tests
```

## Customization

Edit `lib/content.ts` to update the name, contact information, social links, projects, and experience. Replace the corresponding files in `public/` with your own assets. Global styles live in `app/globals.css`.

## License

The source code is released under the [MIT License](LICENSE).

My name, photos, logo, personal text, and project images are excluded from that license. Replace them with your own when adapting the portfolio. Third-party assets remain subject to their respective licenses.
