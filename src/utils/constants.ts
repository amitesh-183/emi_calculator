import type { Step } from "../types";

export const STEPS: Step[] = [
  { key: "amount", short: "Loan amount" },
  { key: "rate", short: "Interest rate" },
  { key: "tenure", short: "Tenure" },
  { key: "review", short: "Review" },
];

export const AMOUNT_PRESETS = [
  { value: 100000, label: "₹1L" },
  { value: 500000, label: "₹5L" },
  { value: 1000000, label: "₹10L" },
  { value: 2500000, label: "₹25L" },
];

export const RATE_PRESETS = ["8.5", "9.5", "10.5", "12"];

export const MIN_TENURE = 1;
export const MAX_TENURE = 30;
export const DEFAULT_TENURE = 10;
