# Sitthan Chariyawattanarut — Portfolio Website

![Portfolio screenshot](docs/screenshot.png)

**Live site:** [bird-sitthan.vercel.app](https://bird-sitthan.vercel.app/)

Tech Stack: React, Vite, Tailwind CSS · Deployed on Vercel

My personal portfolio, which shows the same information as my resume: skills, featured projects, work history and education. The minimal one-page layout is inspired by [leerob.com](https://leerob.com).

## Features

- **Default / Long view:** Default shows a short summary that matches my resume, and Long shows extra projects and experience.
- **Long-mode reveal effect:** when you switch to Long, a green line moves down the page and each new item fades in after the line passes it. This makes the change easy to see on mobile.
- **Responsive layout:** one column on mobile, and two columns with an illustration panel on desktop.
- **Data-driven content:** all skills, projects, jobs and education come from one file (`src/data/portfolioData.js`), so the site is easy to update.
- **Accessible motion:** the animation is skipped for users who turn on "reduce motion" on their device.

## Implementation Details

- The reveal effect uses the Web Animations API (`element.animate`) inside `useLayoutEffect`. The delay of each item is based on its position on the page, so items appear in order from top to bottom.
- Items that only appear in Long mode are marked with `isLongOnly: true` in the data file and get a green left border.
- No UI library is used. All styling is done with Tailwind CSS utility classes.

## Project Structure

```text
src/
├── App.jsx                # Layout, Default/Long state and the reveal effect
├── components/            # Header, About, Toggle, Skills, Projects, WorkHistory, Education, NavMenu
└── data/portfolioData.js  # All content shown on the site
```

## Getting Started

```bash
git clone https://github.com/bird-sitthan/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Contact

- Email: [bird.sitthan@gmail.com](mailto:bird.sitthan@gmail.com)
- GitHub: [github.com/bird-sitthan](https://github.com/bird-sitthan)
