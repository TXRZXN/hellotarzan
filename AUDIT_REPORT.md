# 🛡️ Project Health & Global Rules 360° Audit Report

> **Target Project:** `hellotarzan` (`D:\Work_Git\hellotarzan`)  
> **Inspection Date:** 2026-11-13  
> **Audited By:** `system-inspector` (Specialized Multi-Agent Swarm)  
> **Overall Health Score:** `88 / 100` — **Grade: B+**  
> **Verdict:** `CONDITIONAL PASS — PRODUCTION READY WITH ACTIONABLE HARDENING`  

---

## 🧭 Executive Summary

ระบบ **Hello Tarzan (`hellotarzan`)** เป็น Portfolio Website พัฒนาด้วย **Next.js 15 (App Router)**, **React 18**, **TypeScript 5**, และ **Tailwind CSS** จัดโครงสร้างแบบ **Feature-Sliced Modular Architecture** ที่มีความเป็นระเบียบสูงมาก มีเอกสารสถาปัตยกรรม (`ARCHITECTURE.md`) พร้อมแผนภาพเชิงโต้ตอบแบบ Standalone HTML (**Archify**) ถึง 3 ชุด

ด้านการทดสอบ มีความโดดเด่นเป็นพิเศษด้วยชุดทดสอบ **Vitest + React Testing Library** จำนวน 13 ไฟล์ รวม 39 Test Cases ผ่านฉลุย 100% พร้อมระดับ **Line Coverage สูงถึง 92.01%** (เกินเป้าหมาย Global Rule 15 ที่ $\ge 80\%$) และคอมไพล์ Static Pages ทั้ง 12 เส้นทางผ่านเรียบร้อยใน 7.0 วินาที

อย่างไรก็ตาม การตรวจสอบเชิงลึก 360 องศาตรวจพบประเด็นความเสี่ยงสำคัญที่ต้องดำเนินการแก้ไข ได้แก่:
1. **Security & Information Disclosure:** `POST /api/send-email` ส่ง `error.message` คืนกลับ Client เมื่อเกิดข้อผิดพลาดระดับ Server/SMTP (HTTP 500) ซึ่งเสี่ยงต่อการรั่วไหลของข้อมูลภายในระบบ (CWE-209 / OWASP A05)
2. **Memory Leak in Serverless:** ตัวแปร `rateLimitMap` ใน Route Handler ไม่มีการ Evict/Cleanup IP ที่หมดอายุ
3. **Supply Chain CVEs:** ตรวจพบ 15 ช่องโหว่จาก `npm audit` (1 Critical, 10 High) ซึ่งมีแพ็กเกจ `nodemailer`, `tar`, `postcss` รวมอยู่ด้วย
4. **Tooling & Scripts:** คำสั่ง `npm run lint` (`next lint`) ล้าสมัยใน Next.js 15 และ `eslint.config.mjs` ยังไม่ได้ใส่ ignore patterns ให้กับ `.next/**`
5. **Governance & Legal:** ขาดไฟล์ `AGENTS.md` ที่ Root ของโปรเจกต์ (Rule 19) และฟอร์มติดต่อยังขาด PDPA Consent / Privacy Notice (Rule 20)

```
┌─────────────────────────────────────────────────────────────┐
│                     OVERALL RADAR SCORE                     │
│                                                             │
│   Architecture & Layers:      [95 / 100] (Excellent)        │
│   Code Quality & Clean Code:  [88 / 100] (Good)             │
│   Security & Governance:      [76 / 100] (Needs Hardening)  │
│   Testing & Verification:     [94 / 100] (Outstanding)     │
│   UI/UX Craftsmanship:        [92 / 100] (Very Good)        │
│   Database & Performance:     [95 / 100] (Excellent)        │
│   API & Contracts:            [80 / 100] (Good)             │
│   Production Readiness:       [82 / 100] (Good)             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🌟 1. Strengths & Compliant Highlights (จุดที่ทำได้ดี)

- **Feature-Sliced Modular Architecture (Rule 02):** โครงสร้างโปรเจกต์แยกส่วน Routing (`src/app`), Domain Modules (`src/features/*`), และ Shared Infrastructure (`src/shared/*`) อย่างชัดเจนตาม Dependency Rule ปราศจาก Circular Dependency
- **High-Standard Automated Testing (Rule 15):** มีชุดทดสอบครบทั้ง Unit, Component Widget, และ API Handler อัตราความครอบคลุมสูงถึง **92.01% Lines / 85.27% Branches** พร้อม Setup Global Mocks ที่รวดเร็ว
- **Interactive Architectural Evidence (Archify):** มีแผนภาพสถาปัตยกรรมแบบ Standalone HTML พร้อม Inline SVG และลิงก์ย้อนกลับไปยังบรรทัดโค้ดจริงในโฟลเดอร์ `.archify/`
- **Zero Type Errors & Zero Linter Warnings in Source Code (Rules 01 & 18):** คำสั่ง `npx tsc --noEmit` และ `npx eslint src/` ผ่าน 100% โดยไม่มีข้อผิดพลาดแม้แต่จุดเดียว
- **Asset & Web Performance (Rule 09):** ปรับปรุงไอคอนเป็น Vector SVG (`icon.svg`), รองรับ AVIF/WebP, มี Tree-shaking กับ `lucide-react`, ขนาด Shared First Load JS เพียง 103 kB

---

## 📋 2. Strict Compliance Matrix (ตารางตรวจสอบ 20 Global Rules & Skills)

| Dimension / Rule | Target Standard | Status | Auditor Notes |
|---|---|:---:|---|
| **01. Universal Standards** | Clean Code, SRP, DRY, Naming, Max 50 lines | `[WARN]` | มี `console.error` ในโค้ด Production 2 จุด และมี `any` 3 จุดในไฟล์ชุดทดสอบ |
| **02. Architecture & Layers** | Explicit boundaries, dependency rule, Clean Arch | `[PASS]` | โครงสร้าง Feature-Sliced Modular สะอาดและเป็นระเบียบสูงมาก |
| **03. Security** | OWASP Top 10, no hardcoded secrets, input sanitization | `[WARN]` | API ส่งคืน `error.message` ตรงสู่ Client (เสี่ยง Info Leak), ไม่มี In-Memory Map Cleanup |
| **04. API Contract** | Strict DTO, error schemas, OpenAPI alignment | `[WARN]` | ขาดไฟล์ OpenAPI Spec 3.1 สำหรับ `POST /api/send-email` |
| **05. Error Handling** | Structured Result/Error patterns, no silent catch | `[PASS]` | มี Try/Catch และ Toast Feedback แจ้งเตือนผู้ใช้ชัดเจน |
| **06. Validation** | Schema validation at all entry boundaries | `[WARN]` | ตรวจสอบผ่าน Regex/Condition แบบ Manual แนะนำให้ใช้ Zod หรือ Schema Validator |
| **07. Async & Concurrency** | Race condition prevention, Promise safety, timeout | `[PASS]` | ป้องกัน Double Submit ด้วย `isSubmitting`, Await Promise ถูกต้อง |
| **08. Immutability & State** | Pure functions, immutable state, value objects | `[PASS]` | ใช้ Functional State Updaters, Data Stores เป็น Static Read-only |
| **09. Performance** | Cache strategies, memoization, low bundle impact | `[PASS]` | Shared JS เพียง 103 kB, รองรับ Next.js AVIF/WebP, Vector SVG |
| **10. Database & SQL** | Proper indexes, no N+1 queries, migration safety | `[N/A]` | สถาปัตยกรรมเป็น Static Portfolio ไม่มี Database โดยตรง |
| **11. Pagination** | Cursor/Keyset over offset, max page limits | `[N/A]` | ข้อมูลชุดเล็ก กรองผ่าน Category Filter Pills ใน Client |
| **12. Event-Driven** | Outbox pattern, idempotent consumers, DLQ | `[N/A]` | ไม่มี Message Broker ภายนอก |
| **13. Complexity Reduction** | Cyclomatic complexity $\le$ 10, flat branching | `[PASS]` | ฟังก์ชันสั้น อ่านง่าย Guard Clauses ครอบคลุม |
| **14. Observability** | Structured JSON logs, trace IDs, healthchecks | `[WARN]` | ขาด Healthcheck Endpoint (`/api/health`) และยังใช้ `console.error` ดิบ |
| **15. Testing & Verification** | Coverage target $\ge$ 80%, Unit/Integration/E2E | `[PASS]` | Coverage 92.01% Lines, 39 Tests ผ่าน 100% |
| **16. Production Readiness** | Graceful shutdown, 12-Factor configs, deployment check | `[WARN]` | `npm run lint` ล้มเหลวเนื่องจาก Next.js 15 deprecate `next lint` |
| **17. Workflow & Docs** | `ARCHITECTURE.md`, `AGENTS.md`, `TASK.md` present | `[WARN]` | ขาด `AGENTS.md` ที่โปรเจกต์รูท (แต่มี `ARCHITECTURE.md` และ `TASK.md` ดีมาก) |
| **18. Language Specific** | Idiomatic Next.js / React / TypeScript patterns | `[PASS]` | ใช้ App Router, `"use client"`, Metadata API, Tailwind CSS ถูกต้อง |
| **19. Agentic AI & AST10** | Safe tool execution, pinned deps, no auto-drift | `[WARN]` | มี Dependencies 31 รายการที่ยังใช้ Wildcard (`^`, `~`) และขาด `AGENTS.md` |
| **20. Legal & Governance** | PDPA, 90-day access logs, user consent, privacy | `[WARN]` | ฟอร์มรับข้อมูลบุคคล (Name, Email) แต่ยังไม่มีคำยินยอม PDPA / Privacy Notice |
| **Specialized: Impeccable UI** | Visual hierarchy, contrast, touch targets, accessibility | `[PASS]` | ออกแบบประณีต มี Filter Pills, Micro-interactions, Toast, Dark/Light mode |
| **Specialized: Supply Chain** | Dependency audit, CVE advisory scanning | `[WARN]` | พบ 15 ช่องโหว่จาก `npm audit` (1 Critical `tar`, 10 High) |

*Status Legend: `[PASS]` ผ่านเกณฑ์สมบูรณ์ · `[WARN]` ควรปรับปรุง · `[FAIL]` ผิดกฎร้ายแรง · `[N/A]` ไม่เกี่ยวข้องกับ Stack นี้*

---

## 🔍 3. Issue-Driven Detailed Findings (ข้อบกพร่องและสิ่งที่ต้องปรับปรุง)

### 🚨 Critical / High Priority (`[MUST]`)

#### 1. `[MUST]` API Error Handling Leaks Internal Server / SMTP Exceptions (OWASP A05 / CWE-209)
- **Location:** [src/app/api/send-email/route.ts#L110-L114](file:///d:/Work_Git/hellotarzan/src/app/api/send-email/route.ts#L110-L114)
- **Dimension & Rule:** Rule 03 (Security) & Rule 05 (Error Handling)
- **Root Cause & Impact:** ในบล็อก `catch (error)` มีการนำ `error.message` หรือ `String(error)` ส่งตรงกลับไปใน HTTP 500 JSON Payload หากการเชื่อมต่อ SMTP ล้มเหลว หรือเกิด Authentication Error จะทำให้ข้อมูลเซิร์ฟเวอร์ภายในหรือ Credential Context รั่วไหลไปยังผู้โจมตี
- **Recommended Remediation:**
```typescript
// ❌ Current / Problematic:
} catch (error) {
  console.error('Send email error:', error)
  const errorMessage = error instanceof Error ? error.message : String(error)
  return NextResponse.json({ success: false, error: errorMessage }, { status: 500 })
}

// ✅ Recommended Fix:
} catch (error) {
  // บันทึก Log ฝั่ง Server (หรือส่งเข้าระบบ Structured Logger)
  console.error('[SendEmailError]', error instanceof Error ? error.stack : error)
  
  // ส่งข้อความทั่วไปที่ปลอดภัยกลับ Client เท่านั้น
  return NextResponse.json(
    {
      success: false,
      error: 'เกิดข้อผิดพลาดในการส่งข้อความ กรุณาลองใหม่อีกครั้งในภายหลัง (Unable to send message)',
    },
    { status: 500 }
  )
}
```

---

#### 2. `[MUST]` In-Memory Rate Limiting Memory Leak Risk (CWE-400)
- **Location:** [src/app/api/send-email/route.ts#L10-L29](file:///d:/Work_Git/hellotarzan/src/app/api/send-email/route.ts#L10-L29)
- **Dimension & Rule:** Rule 03 (Security) & Rule 09 (Performance)
- **Root Cause & Impact:** `rateLimitMap` เป็น `new Map<string, RateLimitRecord>()` ที่ไม่มีการกวาดลบ (Eviction/Cleanup) IP ที่พ้นกำหนด `resetAt` หากมี Request จำนวนมาก Map จะสะสมขยายตัวไปเรื่อยๆ จนเกิดปัญหา Memory Consumption
- **Recommended Remediation:**
```typescript
// ✅ เพิ่มกลไก Passive Eviction เมื่อขนาด Map ใหญ่เกินเกณฑ์:
function isRateLimited(ip: string): boolean {
  const now = Date.now()

  // Evict expired entries if Map size exceeds 1,000 to prevent unbounded memory growth
  if (rateLimitMap.size > 1000) {
    for (const [key, val] of rateLimitMap.entries()) {
      if (now > val.resetAt) {
        rateLimitMap.delete(key)
      }
    }
  }

  const record = rateLimitMap.get(ip)
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true
  }

  record.count += 1
  return false
}
```

---

#### 3. `[MUST]` Next.js 15 Linter Script Deprecation & ESLint Flat Config Alignment
- **Location:** [package.json#L10](file:///d:/Work_Git/hellotarzan/package.json#L10) และ [eslint.config.mjs#L12-L14](file:///d:/Work_Git/hellotarzan/eslint.config.mjs#L12-L14)
- **Dimension & Rule:** Rule 16 (Production Readiness) & Rule 18 (Next.js)
- **Root Cause & Impact:** คำสั่ง `"lint": "next lint"` ถูกเลิกใช้ (Deprecated) ใน Next.js 15 และพยายามรันคำสั่ง `npm install` ภายใน sandbox ทำให้เกิดความล้มเหลว และ `eslint.config.mjs` ยังไม่ได้ตั้งค่า Ignore ให้กับ `.next/**`, `coverage/**` ทำให้คำสั่ง `npx eslint .` วิ่งไปตรวจไฟล์ Bundle ใน `.next` จนเกิด Error นับพันจุด
- **Recommended Remediation:**
```javascript
// ✅ ใน eslint.config.mjs:
const eslintConfig = [
  {
    ignores: [".next/**", "coverage/**", "node_modules/**", "test-audit-report/**"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
```
และใน `package.json`:
```json
// ✅ เปลี่ยนสคริปต์ lint:
"scripts": {
  "lint": "eslint .",
  ...
}
```

---

### ⚠️ Medium Priority (`[SUGGEST]`)

#### 4. `[SUGGEST]` เคลียร์ ESLint Violations ในไฟล์ชุดทดสอบ (`tests/setup.ts` & `tests/components/theme-provider.test.tsx`)
- **Location:** [tests/setup.ts#L8-L16](file:///d:/Work_Git/hellotarzan/tests/setup.ts#L8-L16) และ [tests/components/theme-provider.test.tsx#L6](file:///d:/Work_Git/hellotarzan/tests/components/theme-provider.test.tsx#L6)
- **Dimension & Rule:** Rule 01 (Universal - Clean Code) & Rule 15 (Testing)
- **Root Cause & Impact:** มีการใช้ `: any` และตัวแปร Unused Destructuring (`fill`, `priority`) ซึ่งขัดต่อกฎ Clean Code และทำให้ ESLint บนโฟลเดอร์ `tests/` ไม่ผ่าน
- **Recommended Remediation:**
```typescript
// ใน tests/setup.ts:
vi.mock('next/image', () => ({
  __esModule: true,
  default: ({ fill: _fill, priority: _priority, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return React.createElement('img', props)
  },
}))

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    return React.createElement('a', { href, ...rest }, children)
  },
}))

// ใน tests/components/theme-provider.test.tsx:
vi.mock('next-themes', () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="theme-provider">{children}</div>
  ),
}))
```

---

#### 5. `[SUGGEST]` ปรับปรุง PDPA & Privacy Consent บน Contact Form
- **Location:** [src/features/contact/components/contact-form-widget.tsx#L111](file:///d:/Work_Git/hellotarzan/src/features/contact/components/contact-form-widget.tsx#L111)
- **Dimension & Rule:** Rule 20 (Legal, Governance & PDPA)
- **Root Cause & Impact:** ฟอร์มรับข้อมูลชื่อและอีเมลส่วนบุคคลของผู้ติดต่อ แต่ยังไม่มีข้อความแจ้งเตือนวัตถุประสงค์การใช้งานข้อมูล (Privacy Disclaimer) ตามข้อกำหนด PDPA
- **Recommended Remediation:**
เพิ่มข้อความชี้แจงขนาดเล็กใต้ปุ่ม Send Message:
```tsx
<p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
  * ข้อมูลที่ท่านกรอกจะถูกใช้เพื่อการติดต่อกลับเท่านั้นตามนโยบายความเป็นส่วนตัว (PDPA Compliant)
</p>
```

---

#### 6. `[SUGGEST]` สร้างไฟล์ `AGENTS.md` และสร้าง Healthcheck Endpoint
- **Location:** โปรเจกต์รูท (`d:\Work_Git\hellotarzan\AGENTS.md`) และ [src/app/api/health/route.ts](file:///d:/Work_Git/hellotarzan/src/app/api/health/route.ts)
- **Dimension & Rule:** Rule 14 (Observability), Rule 17 (Workflow) & Rule 19 (AI Governance)
- **Recommended Remediation:**
สร้าง `AGENTS.md` เพื่อสรุป Operational Guardrails สำหรับ AI Coding Agents และสร้าง Endpoint `/api/health` คืนค่า `{ status: "ok", timestamp: "..." }` เพื่อรองรับ Uptime Monitoring

---

### 💡 Minor / Low Priority (`[NIT]`)

- `[NIT]` [package.json#L14-L50](file:///d:/Work_Git/hellotarzan/package.json#L14-L50): ทำการ Pin version ของ Dependencies ใน `package.json` โดยถอดเครื่องหมาย `^` และ `~` ออกตามมาตรฐาน Rule 01/19
- `[NIT]` [src/features/contact/hooks/use-contact-form.ts#L69](file:///d:/Work_Git/hellotarzan/src/features/contact/hooks/use-contact-form.ts#L69): เอา `console.error(error)` ออกจาก Client Hook หรือใช้ Toast สำหรับจัดการ Error
- `[NIT]` [package.json#L29](file:///d:/Work_Git/hellotarzan/package.json#L29): ตรวจพบ `@tailwindcss/postcss: ^4` ร่วมกับ `tailwindcss: ^3.4.17` ควรเคลียร์ Dependency ที่ไม่ได้ใช้

---

## 🗺️ 4. Prioritized Remediation Roadmap (แผนปฏิบัติการปรับปรุงระบบ)

```
                       REMEDIATION ROADMAP
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
   Phase 1 (Immediate)     Phase 2 (Hardening)     Phase 3 (Polishing)
   • Fix [MUST] Error Leak • Fix Test ESLint Any   • Add PDPA Disclaimer
   • Add RateLimit Cleanup • Migrate 'lint' Script • Pin Dependencies
   • Ignore .next in ESLint• Add /api/health Route • Supply Chain Updates
```

### 🚀 Phase 1: Blocker Removal & Security Hardening (ลงมือทำทันที)
- [ ] **Task 1.1:** ปรับปรุง Error Catching ใน `src/app/api/send-email/route.ts` ไม่ให้ส่ง `error.message` ดิบออกไป และเพิ่ม Map Eviction ป้องกัน Memory Leak
- [ ] **Task 1.2:** อัปเดต `eslint.config.mjs` เพิ่ม `ignores: [".next/**", "coverage/**", "node_modules/**"]` และเปลี่ยนคำสั่ง `"lint"` ใน `package.json` เป็น `"eslint ."`
- [ ] **Task 1.3:** สร้างไฟล์ `AGENTS.md` ที่โปรเจกต์รูทเพื่อเติมเต็ม AI Governance Baseline

### 🛠️ Phase 2: Structural & Quality Improvements (ระยะกลาง)
- [ ] **Task 2.1:** เคลียร์ `any` และ Unused Destructuring ใน `tests/setup.ts` และ `tests/components/theme-provider.test.tsx` ให้คำสั่ง `npx eslint tests/` ผ่าน 0 errors
- [ ] **Task 2.2:** สร้าง Healthcheck API Route ที่ `src/app/api/health/route.ts` เพื่อรองรับ Production Observability
- [ ] **Task 2.3:** อัปเดตแพ็กเกจที่มีช่องโหว่ความปลอดภัยผ่าน `npm audit fix` (โดยเฉพาะ `nodemailer` และเครื่องมือบิลด์)

### ✨ Phase 3: Craftsmanship & Hygiene (ระยะยาว)
- [ ] **Task 3.1:** เพิ่มข้อความ PDPA Notice บน Contact Form Widget
- [ ] **Task 3.2:** ถอด `console.error` ตกค้างใน `src/features/contact/hooks/use-contact-form.ts`
- [ ] **Task 3.3:** ทำการ Pin version dependencies ทั้งหมดใน `package.json`

---

> 💬 **Next Step:** คุณสามารถสั่งให้ทีม AI เริ่มแก้ปัญหาตามรายการ Phase 1 หรือระบุข้อที่ต้องการให้แก้ไขได้ทันที

