# Wehouse Clone - Tech-Powered Construction Site

India's No.1 tech-powered smart home construction company clone. Built with high-performance vanilla JavaScript, Vite, and modern CSS principles.

## 🚀 Key Features
- **Pixel-Perfect Clone**: High-fidelity replication of [wehouse.in](https://wehouse.in).
- **Tech-First Stack**: Built using Vite for ultra-fast development and optimized production builds.
- **Scroll & Visibility Fixes**: Industrial-grade solutions for scroll-blocking and element-reveal bugs.
- **Dynamic Content**: Sections like Stats, Services, Portfolio, and Blogs are dynamically injected via modular JS.
- **Mobile-First Design**: Fully responsive navigation and layout for all devices.
- **Premium Aesthetics**: Glassmorphism effects, reveal-on-scroll animations, and cohesive typography (Montserrat).

## 🛠️ Tech Stack
- **Tooling**: Vite (ESM)
- **Frontend**: Vanilla JavaScript / HTML5 / CSS3
- **Icons**: Font Awesome 6.0
- **Imagery**: Unsplash (High-res placeholders)

## 📄 Pages Included
- `index.html`: Fully expanded homepage with Hero, Stats, Services, Packages, etc.
- `about.html`: Company mission and the 4T principles.
- `portfolio.html`: Showcase of residential, commercial, and interior projects.
- `contact.html`: Contact forms, office locations, and direct links.
- `residential.html`, `commercial.html`, `architecture.html`, `interiors.html`, `pmc.html`: Detailed service-specific deep-dives.

## 🏁 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (Standard LTS version)

### Installation
1.  Clone the repository:
    ```bash
    git clone https://github.com/hamid220-kamal/construction-site--3.git
    cd construction-site--3
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally
To launch the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Building for Production
To generate a production-ready build in the `dist/` folder:
```bash
npm run build
```

## 🐞 Recent Bug Fixes
- **Unscrollable Content**: Fixed issues with `overflow` properties on `body`/`html` tags.
- **Invisible Elements**: Resolved `IntersectionObserver` conflicts and added a fail-safe reveal system.
- **Broken Footer**: Correctly applied footer rendering across all 9 HTML pages via `vite.config.js`.

---
*Created with focus on Reliability and Excellence.*
