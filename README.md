# Mahima Setia — The Metabolic Reset Method Landing Page ...

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

High-converting Next.js 16 (App Router) + Tailwind CSS v4 landing page built for **Mahima Setia** (*Metabolic Reset Specialist & Certified Diabetes Educator*), presenting **The Metabolic Reset Method** — a doctor-guided and nutritionist-led program addressing insulin resistance, metabolic stress, digestion, sleep, and lifestyle factors affecting blood sugar.

---

## 🔗 Repository

- **GitHub Repository**: [https://github.com/connecttws/Mahima_Landing_Page](https://github.com/connecttws/Mahima_Landing_Page)

---

## 🧩 Landing Page Sections & Routes

### Home Page (`src/app/page.tsx`)
1. **Navigation (`Navbar.tsx`)** — Brand identity (`Great Vibes` signature styling) and consultation triggers
2. **Hero & VSL Showcase (`HeroSection.tsx`)** — Headline, VSL video container (`vslEmbedUrl` configurable), and primary consultation CTA
3. **Trust Strip (`TrustStrip.tsx`)** — Core credentials and program highlights
4. **Blood Sugar Challenges (`BloodSugarChallengesSection.tsx`)** — Empathy-driven breakdown of blood sugar and metabolic resistance struggles
5. **The Metabolic Reset Method (`MetabolicMethodSection.tsx`)** — Structured methodology covering nutrition, insulin sensitivity, gut health, sleep, and lifestyle
6. **Client Reviews (`ReviewsSection.tsx`)** — Patient outcomes and testimonials
7. **Meet Mahima (`MeetMahimaSection.tsx`)** — Coach profile and certification overview
8. **FAQ (`FAQSection.tsx`)** — Expandable accordion answering common program and consultation questions
9. **Footer (`Footer.tsx`)** — Final links and disclaimers

### Interactive Booking & Thank-You Flow
- **Consultation Modal (`ConsultationModal.tsx`)** — Context-backed (`ConsultationProvider`) booking modal accessible across all CTAs
- **Confirmation Route (`/thank-you`)** — Dedicated post-booking confirmation page (`src/app/thank-you/page.tsx`)

---

## ⚙️ Configuration (`src/config/site.ts`)

Centralized configuration for brand metadata and external embeds:
- `bookingUrl` — Optional external scheduler URL (e.g., DaySchedule / Calendly); opens `ConsultationModal` when left empty
- `vslEmbedUrl` — Optional Wistia / YouTube / Vimeo embed URL for the hero VSL player

---

## 📂 Project Structure

```
Mahima_Landing_Page/
├── public/
│   └── images/                 # Media assets directory
├── src/
│   ├── app/
│   │   ├── thank-you/page.tsx  # Post-consultation confirmation page
│   │   ├── globals.css         # Tailwind v4 configuration & custom styles
│   │   ├── icon.svg            # App favicon
│   │   ├── layout.tsx          # Root layout with Inter & Great Vibes fonts + ConsultationProvider
│   │   └── page.tsx            # Main landing page
│   ├── components/             # Section components & ConsultationModal
│   └── config/
│       └── site.ts             # Brand, booking URL, and VSL configuration
├── package.json
└── tsconfig.json
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + PostCSS
- **Animations**: [Framer Motion 13](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: `Inter` & `Great Vibes` via `next/font/google`
- **Language**: TypeScript 5
- **Linting**: ESLint 9 (`eslint-config-next`)

---

## 💻 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or pnpm

### Installation

```bash
# Navigate to the project directory
cd "C:\Users\ashis\Desktop\Our TWS\Mahima_Landing_Page"

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Production Build & Lint

```bash
# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```
