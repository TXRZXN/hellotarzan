# 🤖 Agent Operational Guide & System Rules (`AGENTS.md`)

> **Project:** Hello Tarzan Portfolio (`hellotarzan`)  
> **Tech Stack:** Next.js 15 (App Router) · React 18 · TypeScript 5 · Tailwind CSS · Vitest  
> **Architecture:** Feature-Sliced Modular Architecture

---

## 🧭 System Boundaries & Architecture Topology

```
src/
├── app/                  # Thin Next.js Routing, Layout, Metadata, and Server Route Handlers
│   ├── (src)/            # Route group for pages: about, contact, projects, skills
│   ├── api/              # API Route Handlers (send-email, health)
│   ├── globals.css       # Tailwind CSS variables & styles
│   ├── layout.tsx        # Root HTML layout, ThemeProvider & Navigation
│   └── page.tsx          # Home page entry
├── features/             # Feature-Sliced Domain Modules
│   ├── about/            # Biography, Experience, Education
│   ├── contact/          # Contact Form, Validation, useContactForm hook
│   ├── home/             # Hero, Dynamic Text Animations
│   ├── projects/         # Project Showcase, Filter Pills, Carousel
│   └── skills/           # Technical Skills Matrix
└── shared/               # Cross-cutting Infrastructure & Primitives
    ├── components/       # Navigation, ThemeToggle, ThemeProvider, UI Primitives
    └── lib/              # Utility helpers (cn)
```

---

## 🛡️ Non-Negotiable Operational Rules (AST10 & Global Rules)

1. **Verification Before Sign-off:**
   - Every code modification must be verified using the test suite and type check:
     - `npm run lint` — Must report 0 errors
     - `npx tsc --noEmit` — Must report 0 type errors
     - `npm run test` or `npm run test:coverage` — Must pass 100% with $\ge 80\%$ coverage
     - `npm run build` — Must compile cleanly
2. **Security & Information Disclosure (OWASP A05 / CWE-209):**
   - Never expose raw exceptions, stack traces, or internal error messages to client responses in API Route Handlers.
   - Always sanitize inputs and use structured safe responses (`{ success: false, error: "..." }`).
   - Never hardcode credentials — always use `process.env`.
3. **Clean Code & Universal Standards (Rule 01):**
   - Strictly prohibit `console.log` / `console.error` in production client/UI code.
   - Strictly prohibit untyped `: any` without documented architectural necessity.
   - Keep functions concise ($\le 50$ lines) with single responsibility.
4. **Data Protection & PDPA (Rule 20):**
   - Contact forms must clearly state privacy notices regarding how user PII (Name, Email, Message) is utilized.

---

## 🧪 Verification Commands

| Action | Command | Expected Result |
|---|---|---|
| **Lint** | `npm run lint` | 0 errors, 0 warnings |
| **Type Check** | `npx tsc --noEmit` | Exit code 0 |
| **Test Suite** | `npm run test` | All test files passed |
| **Coverage** | `npm run test:coverage` | $\ge 80\%$ line & branch coverage |
| **Build** | `npm run build` | 12 static routes generated |

