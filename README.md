# 🚀 Ultra-Professional Developer Portfolio Website

A world-class, responsive, and aesthetically stunning developer portfolio built with **React 19**, **Vite**, and **Modern CSS**.

Engineered with advanced graphic effects, 60fps smooth animations, interactive transitions, and built using **simple, clean, and modular React code**.

---

## ✨ Features & Advanced Visual Effects

1. **Interactive Canvas Particle Constellation (`ParticleBackground.jsx`)**
   - High-performance 60fps HTML5 Canvas particle network that softly links together and dynamically responds to cursor movement.
   - Zero heavy libraries—pure, lightweight standard Canvas 2D.

2. **Spotlight & 3D Tilt Cards (`SpotlightCard.jsx`)**
   - Interactive glassmorphic cards with mouse-following radial spotlight reflections and subtle 3D perspective tilt (like Vercel & Linear).

3. **Dynamic Hero Section (`Hero.jsx`)**
   - **Role Flipper Animation**: Smoothly cycles between multiple titles (Full-Stack Developer, Modern React Architect, UI/UX Designer, etc.).
   - **Animated Number Counter**: Counts up stats dynamically when loaded (e.g. 25+ Projects, 99% Satisfaction).
   - **Interactive Developer Console**: Executable code snippet box with "Run" and "Copy Code" actions.
   - **Live Availability Pulse**: Glowing beacon showing work status.

4. **Deep-Dive Project Showcase & Modal (`Projects.jsx` & `ProjectModal.jsx`)**
   - Category filtering with live counter badges (`All`, `Full Stack`, `Web App`, `UI/UX`).
   - Project cards with zoom hover overlay and "Quick View".
   - Clicking any project opens a full **Project Modal** displaying key highlights, tech tags, and direct demo/repo links.

5. **Interactive Experience & Education Tabs (`About.jsx`)**
   - Dual-tab toggle switching between **Work Experience** and **Education & Certifications** with glowing timeline markers.
   - Core architecture highlight cards.

6. **Interactive Skills Radar (`Skills.jsx`)**
   - Category filter pills with animated glowing proficiency meters.
   - Tech cloud tags with hover bounce.

7. **Client Testimonials Carousel (`Testimonials.jsx`)**
   - Auto-rotating social proof carousel with star ratings, avatar badges, and manual prev/next navigation.

8. **Interactive Contact Hub (`Contact.jsx`)**
   - 1-click **Copy Email** button with instant feedback toast.
   - Interactive message form with preset topic tags (e.g. "Project Collaboration", "Full-time Role") and success confirmation.

9. **Dynamic Theme Aura Switcher & Scroll Progress (`Navbar.jsx` & `Footer.jsx`)**
   - Switch between **Cyber Indigo**, **Neon Emerald**, **Sunset Rose**, and **Electric Cyan** with one click in the navbar.
   - Circular SVG scroll progress indicator ring that visualizes page read depth.

---

## 📁 Clean Code Architecture

```text
portfolio/
├── src/
│   ├── data/
│   │   └── portfolioData.js       # ⚡ Edit your name, projects, and skills here!
│   ├── components/
│   │   ├── ParticleBackground.jsx # 60fps interactive particle canvas
│   │   ├── SpotlightCard.jsx      # Reusable 3D tilt & mouse spotlight card
│   │   ├── ProjectModal.jsx       # Interactive project deep-dive modal
│   │   ├── Navbar.jsx             # Blur navigation with theme switcher
│   │   ├── Hero.jsx               # Hero with dynamic typing & animated stats
│   │   ├── About.jsx              # Bio & experience/education timeline
│   │   ├── Skills.jsx             # Filterable skills with glowing meters
│   │   ├── Projects.jsx           # Project cards with category filters
│   │   ├── Testimonials.jsx       # Client endorsements carousel
│   │   ├── Contact.jsx            # Form, quick topics & email copy button
│   │   ├── Footer.jsx             # Circular scroll progress & local time clock
│   │   └── Icons.jsx              # Clean SVG icons
│   ├── App.jsx                    # Root layout assembling components
│   ├── index.css                  # Modern stylesheet with CSS variables & animations
│   └── main.jsx                   # React entry point
```

---

## 🛠️ How to Customize Your Portfolio

All your data is neatly separated in **`src/data/portfolioData.js`**. You don't need to change any component code!

Just open [`src/data/portfolioData.js`](file:///c:/Users/ACER/OneDrive/Documents/2nd%20year/2nd%20semester/OR/my%20portfolio%20website/portfolio/src/data/portfolioData.js) and update:
- `personalInfo`: Name, title, roles, email, bio, and stats.
- `skillsData`: Categories, tools, icons, and proficiency percentages.
- `projectsData`: Project titles, descriptions, screenshots, bullet points, and live URLs.
- `experienceData` & `educationData`: Career timeline and education credentials.
- `testimonialsData`: Client reviews, ratings, and quotes.

---

## 💻 Running Locally

Inside the `portfolio` folder:

```bash
# Start Vite development server
npm run dev
```

Visit `http://localhost:5173` to see your portfolio live.

### Building for Production:

```bash
npm run build
```

The optimized static production bundle will be generated in `portfolio/dist/`, ready to deploy to Vercel, Netlify, or GitHub Pages.
