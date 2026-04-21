# DataViz Workshop

An Observable Framework project with a lavender/light-purple theme.

## Setup

Install dependencies:

```bash
npm install
```

## Running locally

Start the development server:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

## Building for deployment

```bash
npm run build
```

The built site will be in the `dist/` folder.

## Deploying to GitHub Pages

1. Build the project:
   ```bash
   npm run build
   ```

2. Push the `dist/` folder to the `gh-pages` branch, or configure your GitHub Actions workflow to do so automatically.

   Using `gh-pages` npm package:
   ```bash
   npm install --save-dev gh-pages
   npx gh-pages -d dist
   ```

3. In your GitHub repo settings, set Pages source to the `gh-pages` branch.

## Project structure

```
dataviz-workshop/
├── observablehq.config.js   # Site configuration (title, pages, theme)
├── package.json
├── src/
│   ├── index.md             # Home page
│   ├── example-dashboard.md # Rocket launches dashboard
│   ├── example-report.md    # Space exploration report
│   ├── project.md           # Project sketches page
│   ├── custom-style.css     # Lavender theme overrides
│   ├── observable.png       # Favicon
│   ├── components/
│   │   └── timeline.js      # Timeline chart component
│   └── data/
│       ├── events.json      # Space events for timeline
│       └── launches.csv.js  # Data loader (fetches from planet4589.org)
```

## Customizing the theme

The lavender background is defined in `src/custom-style.css`. You can adjust the colors by editing the CSS variables:

```css
:root {
  --theme-background: #ede7f6;       /* main background - light lavender */
  --theme-background-alt: #d1c4e9;   /* sidebar / alt background */
  --theme-foreground-focus: #6a1b9a; /* accent color (links, highlights) */
  ...
}
```
