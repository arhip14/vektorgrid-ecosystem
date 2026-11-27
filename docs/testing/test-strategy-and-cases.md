# QA STRATEGY, 30 TEST CASES & REQUIREMENTS TRACEABILITY MATRIX

## 1. Test Strategy
Піраміда тестування: Unit (Vitest — фінанси, валідація, статуси) → Integration (Supertest + Test PostgreSQL) → E2E (Playwright — 20 критичних сценаріїв) → Performance (k6) → Security (OWASP ZAP / pnpm audit).

## 2. Каталог тест-кейсів (30 сценаріїв)

| ID | Модуль | Назва тест-кейсу | Тип | Пріоритет | Вимога |
| :--- | :--- | :--- | :--- | :---: | :--- |
| TC-01 | Auth | Успішна реєстрація користувача та хешування пароля Argon2id | Functional | P0 | FR-AUTH-01 |
| TC-02 | Auth | Авторизація та встановлення HttpOnly cookies | Security | P0 | FR-AUTH-02 |
| TC-03 | Auth | Блокування акаунта після 5 невдалих спроб входу (Lockout) | Security | P0 | FR-AUTH-05 |
| TC-04 | Auth | Ротація Refresh Token та інвалідація сім'ї при повторному використанні | Security | P0 | FR-AUTH-06 |
| TC-05 | RBAC | Заборона доступу Client до `/api/v1/finance/expenses` (403 Forbidden) | Security | P0 | FR-RBAC-01 |
| TC-06 | RBAC | Захист від IDOR: Client A не може читати проєкт Client B | Security | P0 | FR-RBAC-02 |
| TC-07 | Website | Валідація багатокрокової форми Request Project (Zod) | UI/API | P1 | FR-WEB-04 |
| TC-08 | CRM | Автоматичне створення Lead у БД після відправки форми з сайту | Integration | P0 | FR-CRM-01 |
| TC-09 | CRM | Переміщення угоди по Sales Pipeline із записом у DealHistory | Functional | P1 | FR-CRM-03 |
| TC-10 | CRM | Конвертація угоди `CONTRACT_SIGNED` у новий Project | Integration | P0 | FR-CRM-05 |
| TC-11 | PM | Створення завдання з унікальним ключем `VG-101-XX` | Functional | P1 | FR-PM-02 |
| TC-12 | PM | Серверна перевірка дозволених переходів статусів завдання | Functional | P1 | FR-PM-03 |
| TC-13 | Employee | Старт і зупинка таймера обліку часу | Functional | P1 | FR-EMP-02 |
| TC-14 | Employee | Заборона запуску двох одночасних активних таймерів одним користувачем | Business Logic | P1 | FR-EMP-03 |
| TC-15 | Client | Ізоляція внутрішніх коментарів і `hourlyCost` від Client Portal | Security | P0 | FR-CLI-02 |
| TC-16 | Finance | Розрахунок інвойсу через Decimal.js без похибок float | Unit | P0 | FR-FIN-01 |
| TC-17 | Finance | Часткова оплата інвойсу змінює статус на `PARTIALLY_PAID` | Integration | P0 | FR-FIN-03 |
| TC-18 | Finance | Повна оплата змінює статус на `PAID` та створює AuditLog | Integration | P0 | FR-FIN-04 |
| TC-19 | QA | Створення баг-репорту з усіма обов'язковими атрибутами | Functional | P1 | FR-QA-01 |
| TC-20 | QA | Життєвий цикл дефекту: `NEW → ASSIGNED → FIXED → VERIFIED → CLOSED` | Functional | P1 | FR-QA-02 |
| TC-21 | Docs | Завантаження PDF у MinIO з перевіркою MIME-типу та розміру | Security | P1 | FR-DOC-01 |
| TC-22 | Docs | Відхилення завантаження виконуваного файлу `.exe` перейменованого в `.pdf` | Security | P0 | FR-DOC-02 |
| TC-23 | Docs | Генерація короткоживучого Presigned URL (TTL 60s) | Security | P1 | FR-DOC-03 |
| TC-24 | CMS | Публікація статті в CMS та відображення на `/insights/[slug]` | E2E | P2 | FR-CMS-01 |
| TC-25 | Search | Глобальний пошук враховує права доступу (Client не бачить чужих лідів) | Security | P0 | FR-SRC-01 |
| TC-26 | Notify | Асинхронна відправка email через BullMQ у Mailpit при новому ліді | Integration | P2 | FR-NOT-01 |
| TC-27 | API | Відповідь про помилку відповідає формату RFC 9457 Problem Details | API | P1 | NFR-API-01 |
| TC-28 | API | Rate Limiting блокує понад 100 запитів/хв на `/api/v1/auth/login` (429) | Performance | P1 | NFR-SEC-04 |
| TC-29 | Perf | Навантажувальний тест k6: p95 відповіді `/api/v1/projects` ≤ 300ms | Performance | P2 | NFR-PERF-01 |
| TC-30 | UI | Адаптивність головної сторінки та таблиць на мобільному екрані 375px | UI/A11y | P2 | NFR-UX-01 |
