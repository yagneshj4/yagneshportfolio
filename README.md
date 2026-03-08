# 🚀 Yagnesh Yallapu — Personal Developer Portfolio

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Portfolio-Live-brightgreen?style=for-the-badge&logo=vercel)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=for-the-badge&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A modern, animated, and fully responsive personal portfolio to showcase my skills, projects, and experience.**

[🌐 Live Demo](#-live-demo) · [📸 Screenshots](#-screenshots) · [⚡ Quick Start](#-getting-started) · [📬 Contact](#-author)

</div>

---

## 🌐 Live Demo

> 🔗 **[yagnesh-portfolio.vercel.app](https://yagnesh-portfolio.vercel.app)** ← *(update with your actual URL)*

---

## 📸 Screenshots

> Add your screenshots here after deployment!

| Home / Hero | Projects | Skills |
|---|---|---|
| ![Home](screenshots/home.png) | ![Projects](screenshots/projects.png) | ![Skills](screenshots/skills.png) |

> 📝 *Place your screenshots in a `/screenshots` folder at the root of this repo.*

---

## 🧑‍💻 About This Portfolio

Hi, I'm **Yagnesh Yallapu** — a passionate Full-Stack Developer and Computer Science student specializing in building scalable web applications and intelligent systems.

This portfolio is my digital home — a place where I showcase:

- 🧠 My **technical skills** across frontend, backend, and AI/ML
- 🏗️ My **projects**, with live demos and GitHub links
- 📄 My **resume**, available for direct download
- 🏆 My **achievements**, certifications, and open-source contributions
- 📬 A **contact form** for recruiters, hiring managers, and collaborators

**Career Goal:** To join a world-class engineering team where I can solve meaningful problems, grow as an engineer, and contribute to impactful products.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Modern UI** | Clean, premium design with smooth micro-animations |
| 🌓 **Dark / Light Theme** | Seamless theme switching powered by `next-themes` |
| 📱 **Fully Responsive** | Looks great on mobile, tablet, and desktop |
| ⚡ **Blazing Fast** | Built with Vite for near-instant load times |
| 🗂️ **Project Showcase** | Filterable cards with live demo and GitHub links |
| 🛠️ **Skills Section** | Visual skill bars organized by category |
| 📄 **Resume Download** | One-click PDF resume download |
| 📬 **Contact Form** | React Hook Form with Zod validation |
| 🔗 **Social Links** | GitHub, LinkedIn, Email — all in one place |
| 🔍 **SEO Optimized** | Proper meta tags for discoverability |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI component library |
| [TypeScript 5](https://www.typescriptlang.org/) | Type-safe development |
| [Vite 5](https://vitejs.dev/) | Lightning-fast build tool |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | Accessible, composable UI components |
| [Framer Motion](https://www.framer.com/motion/) | Smooth animations |
| [Radix UI](https://www.radix-ui.com/) | Headless accessible primitives |
| [React Router v6](https://reactrouter.com/) | Client-side routing |
| [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) | Form handling & validation |

### Dev Tools
| Tool | Purpose |
|---|---|
| [ESLint](https://eslint.org/) | Code linting |
| [Vitest](https://vitest.dev/) | Unit testing |
| [PostCSS](https://postcss.org/) | CSS processing |
| [npm](https://www.npmjs.com/) | Package management |

### Deployment
| Platform | Purpose |
|---|---|
| [Vercel](https://vercel.com/) | Hosting & CI/CD |

---

## 📁 Project Structure

```
yagnesh-portfolio/
├── public/                  # Static assets (favicon, OG images)
├── src/
│   ├── assets/              # Images, icons
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # shadcn/ui base components
│   │   └── sections/        # Page sections (Hero, About, Projects...)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions (cn, etc.)
│   ├── pages/               # Route-level page components
│   ├── test/                # Unit tests
│   ├── App.tsx              # Root app component & routing
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles & CSS variables
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies & scripts
```

---

## ⚡ Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) v18+
- npm v9+

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/yagneshj4/yagnesh-portfolio.git

# 2. Navigate into the project directory
cd yagnesh-portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser. The page hot-reloads on file saves. 🔥

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint checks |
| `npm run test` | Run unit tests with Vitest |

---

## 🚀 Deployment Guide (Vercel)

The fastest way to deploy this portfolio:

1. **Push** this repo to GitHub *(already done ✅)*
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. **Import** your `yagnesh-portfolio` GitHub repository
4. Set the **Framework Preset** to `Vite`
5. Leave **Build Command** as `npm run build` and **Output Directory** as `dist`
6. Click **Deploy** 🚀

Your site will be live in under 60 seconds with a free `.vercel.app` domain!

> 💡 Every push to `main` automatically triggers a new deployment.

---

## 🎨 Customization Guide

All personal content is centralized for easy editing:

| What to Change | Where to Edit |
|---|---|
| **Name, bio, tagline** | `src/components/sections/Hero.tsx` |
| **About me text** | `src/components/sections/About.tsx` |
| **Projects list** | `src/components/sections/Projects.tsx` |
| **Skills list** | `src/components/sections/Skills.tsx` |
| **Contact details** | `src/components/sections/Contact.tsx` |
| **Social links** | `src/components/sections/Footer.tsx` |
| **Resume PDF** | Replace `public/resume.pdf` |
| **Theme colors** | `tailwind.config.ts` & `src/index.css` |
| **Favicon** | `public/favicon.ico` |

---

## 📊 Performance & Optimization

- ⚡ **Vite** for sub-second builds and HMR
- 📦 **Code splitting** via React lazy loading and dynamic imports
- 🖼️ **Optimized assets** — compressed images and SVG icons
- 🔍 **SEO friendly** — semantic HTML5, meta tags, and Open Graph support
- 🎯 **Lighthouse Score** — targeting 90+ across all categories
- 🌐 **CDN delivery** via Vercel's global edge network

---

## 🔮 Future Improvements

- [ ] 📝 Blog / Devlog section with MDX support
- [ ] 🌍 Multi-language (i18n) support
- [ ] 📊 GitHub stats widget integration
- [ ] 🤖 AI-powered chatbot for visitor questions
- [ ] 🗄️ CMS integration (Sanity / Contentlayer) for easy content updates
- [ ] 📱 PWA support for offline access

---

## 👤 Author

**Yagnesh Yallapu**

| Platform | Link |
|---|---|
| 📧 Email | `your-email@gmail.com` |
| 💼 LinkedIn | [linkedin.com/in/yagneshj4](https://linkedin.com/in/yagneshj4) |
| 🐙 GitHub | [github.com/yagneshj4](https://github.com/yagneshj4) |
| 🌐 Portfolio | [yagnesh-portfolio.vercel.app](https://yagnesh-portfolio.vercel.app) |

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use it as inspiration for your own portfolio!

```
MIT License © 2025 Yagnesh Yallapu
```

See the [LICENSE](./LICENSE) file for details.

---

<div align="center">

⭐ **If you found this helpful, please consider starring the repo!** ⭐

Made with ❤️ by [Yagnesh Yallapu](https://github.com/yagneshj4)

</div>
