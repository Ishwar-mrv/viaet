# VI-AET 2027 — Vision IT Academic Excellence Test Portal

> Official web portal and assessment platform for the **Vision IT Academic Excellence Test (VI-AET 2027)**, organized by **VISION IT COMPUTER INSTITUTE**.

---

## 📌 Overview

**VI-AET (Vision IT Academic Excellence Test)** is a premier state-level talent assessment initiative designed to recognize and reward academic brilliance across schools in Chhattisgarh. The examination provides students from Class 5th to Class 12th (across CGBOARD & CBSE) an objective platform to benchmark their aptitude, subject knowledge, and analytical thinking.

---

## ✨ Key Features

- **🏫 School & Coordinator Registration:**  
  Seamless online registration workflow for schools and institutional test coordinators.

- **🎓 Student Self-Registration:**  
  Simple, bilingual registration portal for students to enroll, choose examination mode (CBT / OMR), and select exam centers.

- **🎫 Admit Card & Hall Ticket Verification:**  
  Instant search and download for official examination admit cards with center details, shift timings, and reporting instructions.

- **📚 Comprehensive Syllabus (Subject-Wise Tree Format):**  
  Detailed, interactive curriculum for:
  - **Class 5th (SCERT):** Complete 2026-27 textbook syllabus (Hindi, English, Mathematics, EVS, and Co-curricular).
  - **Class 6th (NEP 2026-27 SCERT):** Aligned with *Malhar*, *Poorvi*, *Deepakam*, *Ganita Prakash*, *Jigyasa*, and *Social Science*.
  - **Junior Wing (Class 7th – 8th):** Core foundation in Languages, Mathematics, and General Science.
  - **Secondary Wing (Class 9th – 10th):** Board preparation curriculum across all core subjects.
  - **Senior Secondary Wing (Class 11th – 12th):** Compulsory aptitude & language plus 5 specialized streams:
    - Science (PCM - Mathematics)
    - Science (PCB - Biology)
    - Commerce (Accountancy, Business Studies, Economics)
    - Arts & Humanities (History, Political Science, Geography)
    - Agriculture (Agri Science & Crop Production)

- **🏆 Scholarships & Merit Recognition:**  
  Structured awards system celebrating top performers with laptops, tablets, state-level certificates, and institutional recognition trophies.

- **📱 Responsive & Accessible (A11y):**  
  Built with WCAG AA compliance, clean typography, responsive navigation, and mobile-first optimization.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Font:** Inter (via Google Fonts / `next/font`)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ishwar-sing/Vit-aet.git
   cd Vit-aet
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**  
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

To build the project for production deployment:

```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```text
├── public/                 # Static assets, robots.txt, icons
├── src/
│   ├── app/                # Next.js 14 App Router pages & layouts
│   │   ├── admin/          # Admin management interfaces
│   │   ├── admit-card/     # Admit card lookup & print
│   │   ├── live-exam/      # Online CBT test simulator
│   │   ├── result/         # Scorecard & certificate lookup
│   │   ├── school/         # School coordinator portal
│   │   ├── school-register/# School onboarding form
│   │   ├── student-register/# Student self-registration form
│   │   ├── verify/         # Certificate QR verification
│   │   ├── layout.tsx      # Root application layout
│   │   └── page.tsx        # Landing homepage
│   ├── components/         # Reusable UI components
│   │   ├── HeroSection.tsx
│   │   ├── SyllabusSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── DatesAndFeeSection.tsx
│   │   ├── AwardsSection.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── lib/                # Shared utilities & helpers
├── tailwind.config.ts      # Tailwind styling configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

---

## 🏢 Organization

**VISION IT COMPUTER INSTITUTE**  
Academic Excellence Test Division (VI-AET 2027)  
Chhattisgarh, India
