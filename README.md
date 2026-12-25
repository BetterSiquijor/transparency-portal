# Budget BetterSiquijor

**Budget BetterSiquijor** is an independent, volunteer-run national budget transparency portal for **Siquijor Province, Philippines** — built as part of **[BetterSiquijor](https://bettersiquijor.org)**. It shows citizens **every FY 2027 national budget project** for Siquijor (**83 project lines** comparing the National Expenditure Program against House Bill 10858, with links to the exact source document pages) alongside the **enacted budgets (GAA) from FY 2020 to FY 2026** (**486 programs and projects** across 38 searched national departments, plus the yearly ledger of the **Siquijor District Engineering Office**).

> **Note:** Budget BetterSiquijor is an independent community project and is **not** an official provincial, municipal, or national government website. Every figure comes directly from the public [BetterGov.ph Budget API](https://budget.bettergov.ph/docs) behind [budget.bettergov.ph](https://budget.bettergov.ph/hgab/2027/overview).

- **Budget Portal:** [budget.bettersiquijor.org](https://budget.bettersiquijor.org)
- **BetterSiquijor Main Portal:** [bettersiquijor.org](https://bettersiquijor.org)
- **Facebook:** [facebook.com/bettersiquijor](https://facebook.com/bettersiquijor)
- **Source Code:** [github.com/BetterSiquijor/transparency-portal](https://github.com/BetterSiquijor/transparency-portal)

---

## What’s in the App

| Route | Coverage |
| --- | --- |
| **2027 Projects (`/`)** | Headline FY 2027 figures (**₱1.13B** across 55 NEP lines vs. **₱1.68B** across 74 House Bill 10858 lines — compared, never added), the six comparison status groups, and all **83 project lines** across DPWH (**77**), HFEP health facilities (**4**), and farm-to-market roads (**2**) with instant search, program/status/office/reason filters, sorting, shareable URL parameters, and CSV export. |
| **Offices & Districts (`/#offices`)** | Dossier for the **DPWH Siquijor District Engineering Office** (Lone / Tier A, serving **Siquijor, Lone District**), its FY 2027 named-project comparison, status breakdown chips that filter the project table, and district representative context. |
| **Budgets 2020–2026 (`/gaa`)** | Enacted General Appropriations Act (GAA) budgets for Siquijor: the **Siquijor District Engineering Office** yearly budget bar chart grouped by Congress (18th, 19th, and 20th Congress, with FY 2027 proposals set apart from enacted law), interactive year-by-year program totals (`2020`–`2026`), and all **486 programs and projects** naming Siquijor across DPWH (**471** kept), DA (**14**), and DOTr (**1**, *Siquijor Airport*) with search, department/year filters, and CSV export. |
| **Project Detail (`/projects/:program/:id`)** | Exact peso amount in each published budget stage (NEP, House second reading, House third reading, and DPWH transparency listing), direct links to the exact PDF page in the budget documents, version-matching notes, coordinates when published, and scope reasons. |
| **About the Data (`/about`)** | Full audit trail of every API query and row count for FY 2027 and FY 2020–2026 with direct `API ↗` verification links, every hand-excluded namesake row with its published reason, plain-language reading rules and glossary terms, source PDF documents, and verbatim API disclaimers. |

---

## Scope & Data Integrity

Configured in [`portal.config.ts`](portal.config.ts) and verified against the live API via `npm run check`:

- **DPWH Office Ledger:** `Siquijor District Engineering Office` (**66** FY 2027 DPWH lines).
- **Place-Name Matches:** `Siquijor` scoped to **Negros Island Region (`NIR`)** (or lines giving no region), capturing DPWH Central Office projects in Siquijor (circumferential roads, bridges, water systems), HFEP hospitals (*Siquijor Provincial Hospital*, *Lazi Medicare Community Hospital*), farm-to-market roads, and FY 2020–2026 GAA lines across all 38 national departments.
- **Legislative District:** `leg:siquijor:lone` (*Siquijor, Lone District*).
- **Published Exclusions (3 GAA rows):** Three FY 2020–2026 DPWH road items naming *Tubac–New Siquijor–Bergado Barangay Road* in **Mutia, Zamboanga del Norte** are excluded in `portal.config.ts` and published with their full reason on `/about`.

### Data Rules Kept Across Every Page

- **As published, never invented:** Amounts are integer pesos from the API. `null` prints as `—` ("no such line in this document"), never zero.
- **Compared, never added:** The NEP and House Bill 10858 are two versions of one FY 2027 budget; their totals are compared side by side and never summed.
- **Candidates, not findings:** Lines in only one version (*In the House bill only* / *In the NEP only*) are insertion or deletion candidates to check, never labeled as confirmed anomalies. Fuzzy pairings carry an explicit `unconfirmed match` badge.
- **Appropriations, not spending:** Enacted 2020–2026 GAA figures represent legislative authority to spend (`amount > 0`), shown year by year and never added to the 2027 bill.
- **Reconciled in CI:** `npm run check` reconciles all 21 department-year GAA totals against the API’s own `matched_amount` figures on every push and pull request.

---

## Repository Structure

```text
portal.config.ts          Siquijor scope, operator metadata, canonical URL, and namesake exclusions
src/config.ts             Configuration schema and validation checks
src/api/                  Memoised BetterGov.ph Budget API client (all pages) and response types
src/lib/scope.ts          Resolves FY 2027 Siquijor projects and records each row's inclusion reasons
src/lib/gaa.ts            Resolves FY 2020–2026 enacted GAA programs across all 38 departments
src/components/           Masthead, sticky section navigation, footer, office/district dossier, status chips
src/pages/                Home (2027 projects), Enacted (/gaa), Project detail, About the data
src/styles/               Design tokens (theme.css) and editorial ledger layout (app.css)
public/brand/             BetterSiquijor island emblem and BetterGov.ph attribution mark
scripts/check.ts          Live API query & GAA reconciliation check (`npm run check`)
docs/                     API route notes (api.md), deployment (deploy.md), reporting link contract (reporting.md)
```

---

## Run Locally (For Developers)

**Prerequisite:** Node.js `^20.19.0` or `>=22.12.0`

```bash
git clone https://github.com/BetterSiquijor/transparency-portal.git
cd transparency-portal
npm install
npm run check     # verify Siquijor queries & reconcile 2020–2026 totals against the live API
npm run dev       # start Vite at http://localhost:5132
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Vite dev server on `http://localhost:5132` (strict port) |
| `npm run check` | Validate `portal.config.ts` and reconcile all Siquijor figures against the live Budget API (`-- --verbose` for detailed breakdown) |
| `npm run lint` | Run ESLint across TypeScript and React files |
| `npm run build` | Type-check (`tsc -b`) and build static production bundle to `dist/` |
| `npm run preview` | Preview the production `dist/` bundle locally on port `5132` |

---

## License & Attribution

- **Code:** [MIT License](LICENSE). Built on the open-source [BetterGov.ph Transparency Portal](https://github.com/bettergovph/transparency-portal) and powered by the [BetterGov.ph Budget API](https://budget.bettergov.ph/docs).
- **Branding:** Shared [BetterSiquijor](https://bettersiquijor.org) emblem (Siquijor coastline from NAMRIA barangay boundaries; original sun, palm, and wave artwork). Masthead watermark outline adapted from public-domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) map data.
- **Public Records:** Philippine national budget documents (NEP, House Bill 10858, and FY 2020–2026 General Appropriations Acts) are public government works; comparison data carries the verbatim notices displayed on every page of the portal.
