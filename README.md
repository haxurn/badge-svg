## SVG Badge Templates & Demo

This project includes 10 modern, fully vector SVG badge templates for gamified learning platforms (HackTheBox/TryHackMe style).

- **Location:** `public/badges/templates/`
- **Themes:** neon, cyberpunk, hacker-green, purple, matrix, terminal, chrome, platinum, gold, diamond
- **Design:** Minimal, colorized, no backgrounds—just the badge shape and stats, with gradients and effects.
- **Placeholders:** `{{USERNAME}}`, `{{LEVEL}}`, `{{XP}}`, `{{RANK}}`, `{{PROGRESS_PERCENT}}`, `{{COLOR_PRIMARY}}`, `{{COLOR_GLOW}}`

### Live Demo

The home page (`src/BadgeDemo.jsx`) renders all badge templates with sample data and lets you adjust values and scale interactively.

**To run the demo:**

```bash
npm start
```

Then open [http://localhost:3000/](http://localhost:3000/) and scroll to "Badge Templates — Live Demo".

You can:
- Preview all badge designs with sample data
- Change username, level, XP, rank, progress, and scale
- Switch between sample presets

### How to Use the Templates

1. Copy any SVG from `public/badges/templates/`.
2. Replace placeholders with your own data (server-side, client-side, or with a script).
3. Use in your app, profile, or achievement system.

**Example placeholder replacement:**
```js
// Replace {{USERNAME}} etc. in SVG string
svg = svg.replace(/{{USERNAME}}/g, 'neo');
```

### Custom Badge Generation

You can also use `scripts/generate-badges.js` to generate static badges with custom values using the `badge-maker` package.

- Run: `npm run generate-badges`
- Output: `public/badges/` (SVG files)
