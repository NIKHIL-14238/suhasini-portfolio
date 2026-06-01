# Suhasini Bhosale — Portfolio

A cinematic, webtoon-inspired portfolio built with a modern React stack.

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | **React 18** + **Vite** |
| Styling | **Tailwind CSS v3** |
| Animation | **Framer Motion** |
| Scroll Reveal | **react-intersection-observer** (custom hook) |
| Fonts | Google Fonts (Bebas Neue, DM Serif Display, Space Mono, Noto Sans KR) |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Cursor.jsx        # Custom animated cursor
│   ├── Intro.jsx         # Retro camcorder intro screen
│   ├── NameReveal.jsx    # Animated name reveal with thorn SVGs
│   ├── Navbar.jsx        # Fixed navigation bar
│   ├── Hero.jsx          # Hero with webtoon comic panels
│   ├── About.jsx         # About with photo upload frame
│   ├── Skills.jsx        # Animated skill cards + bars
│   ├── Sections.jsx      # Experience, Projects, Certs, Education, Contact, Footer
│   ├── SectionHeader.jsx # Reusable section title component
│   └── ThornSVG.jsx      # Reusable pink thorn SVG components
├── hooks/
│   ├── useCursor.js      # Custom cursor position + hover logic
│   └── useReveal.js      # IntersectionObserver scroll reveal hook
├── data/
│   └── portfolio.js      # All content in one place — easy to edit
├── App.jsx               # Phase manager: intro → reveal → main
├── main.jsx              # React entry point
└── index.css             # Tailwind + global styles + animations
```

## Customisation

- **Content**: Edit `src/data/portfolio.js` to update name, bio, skills, experience, projects, certs, education, and contact links.
- **Photo**: Click the photo frame in the About section to upload your own photo.
- **Colors**: All palette variables are in `src/index.css` under `:root`.

## Deployment

Works out of the box on **Vercel**, **Netlify**, or **GitHub Pages** (with `vite build`).

```bash
npm run build
# → dist/ folder ready to deploy
```
