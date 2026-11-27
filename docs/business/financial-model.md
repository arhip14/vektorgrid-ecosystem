# ФІНАНСОВА МОДЕЛЬ VEKTORGRID SYSTEMS (36 МІСЯЦІВ)

> **Дисклеймер:** Усі показники є аналітичними припущеннями (`[Припущення]`) для бізнес-планування. Валюта — USD ($).

## Вихідні припущення (Базовий сценарій)
- **Початкові інвестиції (Seed Capital):** $120 000.
- **Середня ставка білінгу (Blended Billable Rate):** $45/год (Рік 1) → $52/год (Рік 2) → $58/год (Рік 3).
- **Billable Utilization Rate:** 70% (Рік 1) → 76% (Рік 2) → 80% (Рік 3).
- **Податковий режим:** Резидентство Дія.City в Україні (орієнтовна ефективна ставка податків та зборів закладена в OPEX/Payroll).

## Зведена таблиця за 3 сценаріями (USD)

| Показник | Песимістичний (36 міс.) | Базовий (36 міс.) | Оптимістичний (36 міс.) |
| :--- | :---: | :---: | :---: |
| **Виручка (Revenue) — Рік 1** | $240 000 | $384 000 | $540 000 |
| **Виручка (Revenue) — Рік 2** | $620 000 | $1 152 000 | $1 680 000 |
| **Виручка (Revenue) — Рік 3** | $1 250 000 | $2 496 000 | $3 850 000 |
| **Чистий прибуток (Net Profit) — Рік 1** | -$58 000 | -$14 400 | +$42 000 |
| **Чистий прибуток (Net Profit) — Рік 2** | +$48 000 | +$184 320 | +$352 800 |
| **Чистий прибуток (Net Profit) — Рік 3** | +$162 500 | +$474 240 | +$847 000 |
| **Break-even Point (місяць)** | 14-й місяць | 8-й місяць | 5-й місяць |
| **Команда на 36-й місяць** | 38 осіб | 75 осіб | 115 осіб |
| **Активні клієнти (36-й місяць)** | 12 | 24 | 38 |

## Формули розрахунку ключових метрик
- `Revenue = Active Billable Engineers × 160 h/month × Utilization Rate × Blended Rate`
- `Gross Profit = Revenue - Direct Delivery Costs (Payroll + Cloud Project Costs)`
- `Gross Margin = (Gross Profit / Revenue) × 100%`
- `EBITDA = Operating Profit + Depreciation + Amortization`
- `CAC = (Marketing Spend + Sales Spend) / New Clients Acquired`
- `LTV = Average Monthly Revenue per Client × Gross Margin × Average Client Lifespan (months)`
- `Runway = Cash Reserve / Monthly Net Burn Rate`
