# Muhammad Hamza Ahsan — Engineering & Creative Portfolio

A premium, modern portfolio website built to showcase the intersection of systematic engineering and creative digital design. This repository serves as a professional portfolio featuring software projects, verified certifications, and a full-scale graphic design gallery.

[![Deployment Status](https://img.shields.io/badge/Deployment-Vercel-success?style=flat&logo=vercel)](https://vercel.com)
[![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20TypeScript%20%7C%20Tailwind-blue?style=flat)](https://react.dev)

---

## Key Features

- **Scroll-triggered Animations** — Every section fades and slides into view as the user scrolls, powered by Framer Motion's `whileInView`
- **Animated Skill Bars** — Progress bars fill with a gradient sweep on scroll to visually represent proficiency levels
- **Alternating Timeline** — Academic journey rendered as an interactive vertical timeline with alternating left/right layout
- **Contact Form** — Functional message form integrated with Web3Forms API with loading and success states
- **Certificates Gallery** — Dedicated gallery page
- **Graphics Gallery** — Separate page showcasing graphic design work
- **Resume Download** — One-click resume download with education and experience summary inline
- **Responsive Navbar** — Sticky glassmorphism navbar with animated mobile drawer and GitHub/LinkedIn links
- **Glassmorphism UI** — Consistent frosted-glass card style with backdrop blur across all sections
- **Dark Theme** — Deep navy dark theme with gold accent color throughout

---

## 🛠️ Tech Stack & Tooling

| Category | Technologies / Libraries Used |
| :--- | :--- |
| **Core Framework** | React (Vite) |
| **Language** | TypeScript |
| **Styling & UI** | Tailwind CSS, Lucide React (Icons) |
| **Animations** | Framer Motion |
| **Routing** | React Router DOM |
| **Hosting & CI/CD** | Vercel Deployment Pipeline |

---

## 📂 Project Structure

```bash
src/
├── assets/          # Static media assets (Images, Certificates, Graphics)
├── components/      # Standalone UI components (Navbar, Hero, Sections)
│   ├── HeroSection.tsx          # Cinematic typography introduction
│   ├── GraphicsSection.tsx      # Graphic design portfolio landing banner
│   ├── CertificatesSection.tsx  # Certifications landing banner
│   └── ...
├── pages/           # Dedicated route views
│   ├── Index.tsx                # Core Homepage
│   ├── GraphicsGallery.tsx      # Interactive Graphic Design view
│   └── CertificatesGallery.tsx  # Dynamic 3D-Tilt Credentials view
├── App.tsx          # React Client-side Router mapping
└── main.tsx         # Application entry node
