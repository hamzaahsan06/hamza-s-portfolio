# Muhammad Hamza Ahsan — Engineering & Creative Portfolio

A premium, modern portfolio website built to showcase the intersection of systematic engineering and creative digital design. This repository serves as a professional portfolio featuring software projects, verified certifications, and a full-scale graphic design gallery.

[![Deployment Status](https://img.shields.io/badge/Deployment-Vercel-success?style=flat&logo=vercel)](https://vercel.com)
[![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20TypeScript%20%7C%20Tailwind-blue?style=flat)](https://react.dev)
[![Animations](https://img.shields.io/badge/Animations-Framer%20Motion-purple?style=flat&logo=framer)](https://www.framer.com/motion/)

---

## 🚀 Key Features

* **Cinematic Hero Interface:** Features premium high-end typography reveals and fluid layout entries utilizing advanced cubic-bezier motion curves.
* **Dynamic 3D Tilt Galleries:** Interactive showcase for certificates and graphic designs that realistically tilt in 3D perspective based on real-time mouse coordinates.
* **Fully Responsive Masonry Layouts:** Beautifully optimized multi-column layout frameworks for displaying high-quality visuals cleanly across mobile, tablet, and desktop screens.
* **Modular Codebase:** Optimized using React, TypeScript path aliases (`@/*`), and standalone components to ensure maintainability and blazing-fast loading speeds.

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