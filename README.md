# PRANYUS — Pranam Narmada Yuva Sangh

Official website for **PRANYUS (Pranam Narmada Yuva Sangh)**, a grassroots non-profit organization established in 2014 in Amarkantak, Madhya Pradesh. Dedicated to empowering rural and tribal communities through sustainable development, PRANYUS operates across four key domains: **Health**, **Education**, **Environment**, and **Livelihood**, alongside flagship institutions including **Swami Vivekanand Vidyarthi Bhavan**.

---

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server Components by default)
- **Library**: [React](https://react.dev/) (v19)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled, alias `@/*`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Primary utility styling system)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animation**: [Motion](https://motion.dev/) (Ready for micro-interactions and transitions)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) via `@hookform/resolvers`
- **Linting & Code Quality**: [ESLint](https://eslint.org/) (`eslint-config-next`)

---

## Installation & Setup

### Prerequisites

- **Node.js**: v20.x or higher (tested on Node v24.x)
- **Package Manager**: npm v10.x or higher

### Installation

```bash
# Clone the repository (if not already local)
git clone <repository-url>
cd pranyus-website

# Install dependencies
npm install
```

---

## Development Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js local development server (default port `3000`) |
| `npx tsc --noEmit` | Runs the TypeScript compiler for type checking across the codebase |
| `npm run lint` | Executes ESLint to check for code quality and style adherence |

---

## Build & Production Commands

| Command | Description |
| :--- | :--- |
| `npm run build` | Compiles and builds the production-ready optimized application |
| `npm run start` | Starts the Next.js production server with the built assets |

---

## Initial Folder Architecture

```text
pranyus-website/
│
├── public/
│   ├── images/
│   │   ├── logo/
│   │   ├── homepage/
│   │   ├── about/
│   │   ├── programs/
│   │   ├── institutions/
│   │   ├── events/
│   │   └── common/
│   │
│   ├── videos/
│   ├── documents/
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with HTML/Body wrapper and SEO metadata
│   │   ├── page.tsx           # Initial entry route (Phase 1 baseline)
│   │   ├── globals.css        # Tailwind CSS imports and baseline styling
│   │   ├── not-found.tsx      # Standard 404 handler
│   │   └── favicon.ico
│   │
│   ├── components/
│   │   ├── layout/            # Site layout wrappers, containers
│   │   ├── navigation/        # Header, navbar, mobile menu, breadcrumbs
│   │   ├── ui/                # Base design-system primitives (Button, Card, Input, etc.)
│   │   └── shared/            # Shared composite components (SectionHeader, StatCard, etc.)
│   │
│   ├── features/              # Domain/Feature-oriented modules
│   │   ├── home/              # Hero, stats, pillars, stories
│   │   ├── about/             # Story, founder, governing body, advisory board, POSH
│   │   ├── programs/          # Health, Education, Environment, Livelihood modules
│   │   ├── institutions/      # Swami Vivekanand Vidyarthi Bhavan module
│   │   ├── events/            # Plantation drives, youth festivals, workshops
│   │   ├── impact/            # Stories of change, SDG alignment
│   │   ├── resources/         # Annual reports, audit reports, research, media kit
│   │   └── get-involved/      # Volunteer, internship, partnerships, CSR, donate
│   │
│   ├── config/                # Site metadata, navigation structure, social links
│   ├── data/                  # Static data models derived from organizational documents
│   ├── hooks/                 # Reusable custom React hooks
│   ├── lib/                   # Utility helpers and common libraries
│   ├── types/                 # Shared TypeScript interfaces and type definitions
│   └── styles/                # Supplementary styling utilities and tokens
│
├── docs/
│   └── development-roadmap.md # Multi-phase development roadmap
│
├── .gitignore
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## Current Development Status

- **Phase 1: Project Initialization & Engineering Foundation** — **COMPLETED**
  - Next.js App Router setup with TypeScript and Tailwind CSS.
  - Production dependencies installed (`lucide-react`, `motion`, `react-hook-form`, `zod`, `@hookform/resolvers`).
  - Scalable directory architecture created.
  - TypeScript strict configuration verified with zero errors.
  - ESLint checks passing with zero warnings/errors.
  - Production build compiled successfully.
  - Git initialized with standard ignore rules.

- **Phase 2 & Beyond**: Planned. Awaiting architectural review and approval.
