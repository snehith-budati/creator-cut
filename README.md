# ⚡ CreatorCut — Next-Gen Freelance & Talent Marketplace

<div align="center">

  ![CreatorCut Banner](https://img.shields.io/badge/CreatorCut-Marketplace-8A2BE2?style=for-the-badge&logo=react&logoColor=white)

  **The premier curated directory & marketplace connecting top creators, agencies, and brands with elite video editors, 3D artists, VFX designers, animators, and thumbnail strategists.**

  [![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Stripe](https://img.shields.io/badge/Stripe-JS%20Integrated-008CDD?style=flat-square&logo=stripe&logoColor=white)](https://stripe.com)
  [![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://github.com/snehith-budati/creator-cut/pulls)

  [Features](#-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [Project Structure](#-project-structure) • [Stripe Setup](#-stripe-integration) • [License](#-license)

</div>

---

## 🌟 Overview

**CreatorCut** is a high-performance web application designed for the modern creator economy. Built with **React 19**, **Vite 8**, and a custom **Glassmorphism CSS Design System**, CreatorCut allows YouTubers, TikTokers, production studios, and agencies to instantly discover, vet, and hire top-tier creative talent.

Whether you need a 24-hour turnaround on a viral TikTok edit, a 3D product animation, or a high-CTR YouTube thumbnail, CreatorCut provides an end-to-end platform complete with job boards, rich interactive talent drawers, and Stripe-powered checkout workflows.

---

## ⚡ Features

### 🔍 1. Interactive Freelancer Directory & Search Matrix
- **Niche Filtering**: Seamlessly toggle between **Video Editing**, **3D & Motion Design**, **VFX & Compositing**, **Thumbnail Strategy**, and **Sound Design**.
- **Multi-Parametric Search**: Filter freelancers dynamically by software stack (Premiere Pro, After Effects, DaVinci Resolve, Blender, Cinema4D, Maya), minimum star rating, turnaround time (`12h`, `24h`, `3d`), hourly rates, and keyword matching.
- **Glassmorphism Cards**: Vibrant visual cards showcasing freelancer status badges, verified client badges, turnaround speed, hourly rate, software badges, and portfolio reels.

### 💼 2. Interactive Job Board & Gig Posting
- **Live Job Listings**: Browse open gigs posted by creators and agencies with clear budget ranges, required software, deadline tags, and applicant counts.
- **Post-a-Job Wizard**: Integrated modal for clients to publish new job listings with multi-step validation and optional featured job placement.

### 👤 3. Rich Talent Profile Drawer
- **Portfolio Showcase**: Slide-out drawer displaying full freelancer portfolios, sample video reels, verified client reviews, software proficiency, and turnaround guarantees.
- **Interactive Rate Calculator**: Estimate project costs directly inside the drawer based on video length, complexity, and urgency.
- **Instant Hire / Contact Triggers**: Connect directly with freelancers or launch payment checkout.

### 💳 4. Stripe Payment Gateway Integration
- **Featured Profile Placement**: Talent can upgrade to Featured status to boost visibility at the top of search results.
- **Subscription Plans**: Integrated pricing modal offering **Free**, **Pro Creator**, and **Agency Enterprise** tiers.
- **Simulated & Production Stripe Modal**: Pre-built Stripe card payment interface with test credentials preview and ready-to-wire Stripe.js integration.

### 🎨 5. World-Class Glassmorphism Design System
- **Dark Mode Aesthetic**: Custom HSL-tailored color tokens, glass backdrop blurs (`backdrop-filter`), smooth glow effects, and fluid CSS animations.
- **Ambient Animated Blobs**: Interactive mesh background with animated floating gradient spheres.
- **Responsive Layout**: Designed to render flawlessly across desktop, tablet, and mobile displays.

---

## 🛠️ Tech Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | `React 19` | Modern component hierarchy with high-performance state hooks |
| **Build Tool & HMR** | `Vite 8` | Lightning-fast development server & optimized production bundler |
| **Styling** | `Vanilla CSS3` | Custom design system with HSL tokens, glassmorphism, & dynamic animations |
| **Iconography** | `Lucide React` | Clean, crisp vector icons for seamless UI interaction |
| **Payments** | `@stripe/stripe-js` | Official Stripe JS SDK integration for secure client payments |
| **Linting** | `Oxlint` | Ultra-fast JS/JSX linter for code health |

---

## 📂 Project Structure

```
creator-cut/
├── public/
│   ├── favicon.svg          # CreatorCut custom SVG favicon
│   └── icons.svg            # Sprite icon definitions
├── src/
│   ├── assets/              # Static media assets & images
│   ├── components/
│   │   ├── FreelancerCard.jsx       # Individual freelancer card component
│   │   ├── FreelancerGrid.jsx       # Responsive grid & empty state handler
│   │   ├── Header.jsx               # Navigation bar, niche tabs & CTA buttons
│   │   ├── HeroSection.jsx          # Hero header, search bar & filter controls
│   │   ├── JobBoard.jsx             # Job board interface & gig application modal
│   │   ├── PostJobModal.jsx         # Client 3-step job posting modal
│   │   ├── PricingModal.jsx         # Subscription tiers & featured upgrades
│   │   ├── ProfileDrawer.jsx        # Slide-out talent profile & portfolio drawer
│   │   ├── StripeModal.jsx          # Stripe payment gateway modal
│   │   └── Toast.jsx                # Toast notification system
│   ├── data/
│   │   ├── freelancers.js           # Seed data for 30+ verified creative talents
│   │   └── jobs.js                  # Seed data for active creator & agency jobs
│   ├── App.jsx                  # Application shell & state routing
│   ├── index.css                # Global design system & glassmorphism theme
│   └── main.jsx                 # React entry point
├── index.html                   # HTML entry point with meta tags & Google Fonts
├── package.json                 # Project dependencies & scripts
├── vite.config.js               # Vite configuration
└── README.md                    # Project homepage & documentation
```

---

## 🚀 Quick Start

Follow these simple steps to run CreatorCut locally:

### 1. Prerequisites
Ensure you have **Node.js 18+** and **npm** installed on your system.

```bash
node -v
npm -v
```

### 2. Clone the Repository
```bash
git clone https://github.com/snehith-budati/creator-cut.git
cd creator-cut
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 5. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory.

---

## 💳 Stripe Integration

CreatorCut comes with built-in Stripe payment workflows.

1. **Simulated Mode**: By default, the application includes interactive payment simulation with test credit card auto-fill options (`4242 4242 4242 4242`).
2. **Production Mode**: To connect your live Stripe account:
   - Create a `.env` file in the root directory:
     ```env
     VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here
     ```
   - Pass the key into `@stripe/stripe-js` loader inside `src/components/StripeModal.jsx`.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve CreatorCut:

1. Fork the repository (`https://github.com/snehith-budati/creator-cut/fork`)
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ for creators and freelance artists worldwide.</sub>
</div>
