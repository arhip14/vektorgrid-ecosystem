# ДЕМОНСТРАЦІЙНІ БАГ-РЕПОРТИ (10 ПРИКЛАДІВ)

> **Примітка:** Усі наведені нижче баг-репорти є демонстраційними навчально-методичними артефактами для ілюстрації QA-процесу та не є результатами фактичного тестування розгорнутої системи.

| Bug ID | Модуль | Summary | Severity | Priority | Status | Related Req |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **BUG-001** | Auth/Security | Refresh token не інвалідується після повторного використання скомпрометованого токена | Critical | P0 | New | FR-AUTH-06 |
| **BUG-002** | RBAC/API | IDOR: Клієнт може завантажити документ чужого проєкту при підміні `documentId` | Blocker | P0 | Assigned | FR-RBAC-02 |
| **BUG-003** | Finance | Похибка округлення $0.01 при розрахунку ПДВ 20% для часткової кількості годин | Critical | P1 | In Progress | FR-FIN-01 |
| **BUG-004** | Employee Portal | Дозволяється одночасний запуск двох активних таймерів у різних вкладках браузера | Major | P1 | New | FR-EMP-03 |
| **BUG-005** | CRM/Database | Дублювання запису Lead при подвійному кліку на кнопку Submit форми Request Project | Major | P1 | Fixed | FR-CRM-01 |
| **BUG-006** | UI/Responsive | Горизонтальний скрол на сторінці Kanban-дошки на екранах 375px (iPhone SE) | Minor | P2 | Ready for Retest | NFR-UX-01 |
| **BUG-007** | Performance | N+1 SQL-запит при завантаженні списку проєктів із учасниками (час відповіді > 2.4s) | Major | P1 | Assigned | NFR-PERF-01 |
| **BUG-008** | Documents | Завантаження SVG-файлу зі вбудованим `<script>` не проходить санітизацію (Stored XSS) | Critical | P0 | New | FR-DOC-02 |
| **BUG-009** | Integrations | Падіння BullMQ воркера без повторної спроби при тимчасовій недоступності SMTP | Major | P2 | Verified | FR-NOT-01 |
| **BUG-010** | Business Logic | Угода зі статусом `LOST` може бути конвертована в активний проєкт через прямий POST | Major | P1 | New | FR-CRM-05 |
