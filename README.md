# VektorGrid Systems — Enterprise IT Company & Digital Ecosystem

Повноцінний проєкт сучасної IT-компанії **VektorGrid Systems**, що поєднує бізнес-архітектуру (бізнес-план, 36-місячну фінансову модель, Risk Register, Roadmap), технічну документацію (C4, ER, API, QA, 30 тест-кейсів, 10 демонстраційних баг-репортів) та монорепозиторій цифрової екосистеми (Next.js + NestJS + PostgreSQL/Prisma + Redis/BullMQ + MinIO + Docker).

## Структура репозиторію

```text
vektorgrid-ecosystem/
├── apps/
│   ├── api/          # NestJS Modular Monolith (REST API v1, Prisma, RBAC, Argon2id)
│   ├── web/          # Next.js App Router (Corporate Site, Admin, CRM, Client Portal)
│   └── worker/       # BullMQ Background Worker (Emails, PDF Invoices, Notifications)
├── packages/
│   ├── ui/           # Design System Tokens (Swiss Minimalism, Dark/Light themes)
│   ├── types/        # Shared TypeScript DTOs & RFC 9457 ProblemDetails
│   └── validation/   # Shared Zod Validation Schemas
├── infrastructure/
│   ├── docker/       # Production/Dev Dockerfiles
│   └── nginx/        # Reverse Proxy Config
├── docs/
│   ├── business/     # Business Plan, Financial Model (36m), Risk Register, Roadmap
│   ├── architecture/ # System Architecture (C4), Database Design (ER), Security
│   ├── api/          # REST API v1 & RBAC Matrix
│   └── testing/      # Test Strategy, 30 Test Cases, 10 Bug Reports, Quality Audit
├── tests/
│   ├── unit/         # Vitest unit tests
│   └── e2e/          # Playwright E2E scenarios
├── .github/workflows/# GitHub Actions CI/CD
├── docker-compose.yml
├── .env.example
├── DEVELOPMENT_STATUS.md
└── package.json
```

## Швидкий старт (Локальне середовище)

1. Скопіюйте змінні середовища:
   ```bash
   cp .env.example .env
   ```
2. Запустіть інфраструктуру та сервіси через Docker Compose:
   ```bash
   docker compose up --build -d
   ```
3. Виконайте міграції та наповнення тестовими даними (лише для `development`):
   ```bash
   pnpm install
   pnpm db:migrate
   pnpm db:seed
   ```
4. Доступні сервіси:
   - **Corporate Website & Portals:** `http://localhost:3000`
   - **Backend REST API v1:** `http://localhost:4000/api/v1/health`
   - **MinIO Console (S3 Local):** `http://localhost:9001`
   - **Mailpit (Local SMTP UI):** `http://localhost:8025`

## Статус перевірки
> **Важливо:** Код, конфігурації та тести згенеровані як повний базовий каркас екосистеми. Локальна збірка (`pnpm build`), запуск міграцій (`prisma migrate`) та прогін тестів (`vitest`, `playwright`) мають статус **Not Verified** до фактичного виконання на локальній машині з Node.js 20+ та Docker.
