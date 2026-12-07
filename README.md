# Samadhaan — Loan EMI Calculator

A small, step-by-step loan EMI calculator built with **React + TypeScript + Vite + Tailwind CSS**.

Instead of showing every field at once, the app asks one question at a time, validates it, and finally shows a review screen with a full EMI summary.

## GitHub repository

<!-- TODO: replace this placeholder with your repository URL -->
[github.com/your-username/samadhaan](https://github.com/your-username/samadhaan)

## Features

- **Guided 4-step flow** — loan amount → interest rate → tenure → review
- **Fade animation** between steps
- **Range slider** for tenure (1–30 years)
- **Per-step validation** with inline error messages
- **Instant EMI summary**:
  - Monthly EMI
  - Total interest
  - Principal amount
  - Total payment
  - Principal vs interest split bar
- **Review screen** with edit shortcuts and a "Start over" action
- Fully responsive dark UI

## Tech stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS (via the browser CDN in `index.html`)

## Getting started

```bash
npm install
npm run dev
```

Open the printed URL (default: `http://localhost:5173`).

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## EMI formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` — principal (loan amount)
- `r` — monthly interest rate (`annualRate / 12 / 100`)
- `n` — tenure in months (`years × 12`)

Then:

```
Total payment = EMI × n
Total interest = Total payment − P
```

The 0% interest edge case is handled separately (`EMI = P / n`).

## Validation rules

| Field         | Rule                                      |
| ------------- | ----------------------------------------- |
| Loan amount   | Required, must be greater than 0          |
| Interest rate | Required, must be between 0% and 100% p.a. |
| Tenure        | Slider is constrained to 1–30 years       |

## Project structure

```
src/
├── components/
│   ├── Form.tsx          # step wizard, validation, review screen
│   ├── Header.tsx
│   └── Summary.tsx       # EMI / interest breakdown
├── types/
│   └── index.ts          # shared component and EMI types
├── utils/
│   ├── CalculateEmi.tsx  # EMI calculation
│   ├── constants.ts      # steps, presets, tenure bounds
│   ├── format.ts         # INR currency formatter
│   └── icons.tsx         # shared SVG icons
├── App.tsx               # state + derived EMI result
├── index.css             # theme, fade animation, range slider styles
└── main.tsx
```

## Notes

All figures are estimates. Actual EMI, processing fees, and total interest may differ based on the lender's terms.
