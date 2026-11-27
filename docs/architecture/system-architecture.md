# VektorGrid Systems — System Architecture

## C4 Container Diagram
```mermaid
graph TD
    User[Client / Admin / Employee] -->|HTTPS| Web[Next.js 15 Web App :3000]
    Web -->|REST API + HttpOnly Cookie| API[NestJS Modular Monolith :4000]
    API -->|Prisma ORM| DB[(PostgreSQL 16 :5433)]
    API -->|Cache / Queues| Redis[(Redis 7 :6379)]
    API -->|SMTP Nodemailer| Mailpit[Mailpit SMTP/UI :8025]
```

## Core Business Lifecycle (Sequence)
```mermaid
sequenceDiagram
    participant C as Client (Web)
    participant API as NestJS API
    participant DB as PostgreSQL
    participant M as Mailpit SMTP
    C->>API: POST /api/v1/leads
    API->>DB: Insert Lead
    API->>M: Send Confirmation Email
    API-->>C: 201 Created
    C->>API: POST /api/v1/projects/from-lead/:id
    API->>DB: Create Company, Client, Project
    C->>API: POST /api/v1/invoices
    API->>DB: Calculate 20% Tax (Prisma.Decimal) & Save
    API->>M: Send Invoice Email
```
