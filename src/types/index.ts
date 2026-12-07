export interface EmiResult {
  emi: number;
  principal: number;
  totalInterest: number;
  totalPayment: number;
}

export type StepKey = "amount" | "rate" | "tenure" | "review";

export interface Step {
  key: StepKey;
  short: string;
}

export interface FormProps {
  amount: string;
  setAmount: (amount: string) => void;
  rate: string;
  setRate: (rate: string) => void;
  tenure: number;
  setTenure: (tenure: number) => void;
  result: EmiResult | null;
  onRestart: () => void;
}

export interface SummaryProps {
  result: EmiResult | null;
}
