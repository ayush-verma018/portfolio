# Ayush Verma --- Portfolio

A personal portfolio website showcasing my experience, selected
projects, technical skills, academic achievements, and leadership
activities.
https://portfolio-ayush-ruby-two.vercel.app/#

## Live Website

Add the deployed URL here once the Vercel deployment is complete.

## Built With

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Features

- Responsive portfolio layout
- Hero section with profile image and resume download
- About section
- Professional experience
- Selected projects
- Technical skills
- Academic achievements and leadership activities
- Contact links to GitHub and LinkedIn
- Subtle entrance animations using Framer Motion

## Project Structure

```text
portfolio/
├── public/
│   ├── beach_ayush.jpeg
│   └── Resume.pdf
├── src/
│   ├── components/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

The exact structure may evolve as the portfolio is updated.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/ayush-verma018/portfolio.git
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available Scripts

Command Description

---

`npm run dev` Starts the local development server
`npm run build` Builds the production application
`npm run preview` Previews the production build locally
`npm run lint` Runs ESLint, if configured in the project

## Personalization

To update the portfolio content:

- Edit the relevant components in `src/components/`.
- Place the profile image in `public/` and update its path in the Hero
  component.
- Place the resume PDF in `public/` and update the download link if
  its filename changes.
- Update GitHub, LinkedIn, and email links with the appropriate
  profile details.

## Deployment

This project can be deployed on [Vercel](https://vercel.com/).

For a standard Vite deployment, use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install`

Connect the GitHub repository to Vercel to enable automatic deployments
when changes are pushed to the configured branch.

---

Designed and developed by Ayush Verma.
