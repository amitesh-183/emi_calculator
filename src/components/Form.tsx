import { useState, type CSSProperties, type FormEvent } from "react";
import Summary from "./Summary";
import {
  AMOUNT_PRESETS,
  MAX_TENURE,
  MIN_TENURE,
  RATE_PRESETS,
  STEPS,
} from "../utils/constants";
import { formatCurrency } from "../utils/format";
import { AlertIcon, ArrowLeft, ArrowRight, RestartIcon } from "../utils/icons";
import type { FormProps } from "../types";

const Form = ({
  amount,
  setAmount,
  rate,
  setRate,
  tenure,
  setTenure,
  result,
  onRestart,
}: FormProps) => {
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const isReview = step === STEPS.length - 1;

  const validate = () => {
    if (step === 0) {
      if (!amount.trim()) {
        return "Please enter a loan amount.";
      }
      const value = Number(amount);
      if (!Number.isFinite(value) || value <= 0) {
        return "Loan amount must be greater than zero.";
      }
    }

    if (step === 1) {
      if (!rate.trim()) {
        return "Please enter an interest rate.";
      }
      const value = Number(rate);
      if (!Number.isFinite(value) || value < 0 || value > 100) {
        return "Interest rate must be between 0% and 100%.";
      }
    }

    return null;
  };

  const handleNext = (event?: FormEvent) => {
    event?.preventDefault();
    if (isReview) {
      return;
    }

    const message = validate();
    if (message) {
      setError(message);
      return;
    }

    setError(null);
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setError(null);
    setStep((current) => Math.max(current - 1, 0));
  };

  const goTo = (target: number) => {
    setError(null);
    setStep(target);
  };

  const handleRestart = () => {
    onRestart();
    setError(null);
    setStep(0);
  };

  const handleAmountChange = (value: string) => {
    setAmount(value.replace(/[^\d]/g, ""));
    setError(null);
  };

  const handleRateChange = (value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, "");
    if ((cleaned.match(/\./g) ?? []).length <= 1) {
      setRate(cleaned);
      setError(null);
    }
  };

  const reviewRows = [
    { label: "Loan amount", value: formatCurrency(Number(amount)), step: 0 },
    { label: "Interest rate", value: `${rate}% p.a.`, step: 1 },
    {
      label: "Tenure",
      value: `${tenure} ${tenure === 1 ? "year" : "years"} (${tenure * 12} months)`,
      step: 2,
    },
  ];

  return (
    <form
      onSubmit={handleNext}
      noValidate
      className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/40 backdrop-blur sm:p-8"
    >
      {/* Progress */}
      <div>
        <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em]">
          <span className="text-fuchsia-300">
            Step {step + 1} of {STEPS.length}
          </span>
          <span className="text-slate-500">{STEPS[step].short}</span>
        </div>
        <div className="mt-2.5 flex gap-1.5">
          {STEPS.map((item, index) => (
            <div
              key={item.key}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                index <= step
                  ? "bg-gradient-to-r from-fuchsia-500 to-purple-500"
                  : "bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="mt-8 min-h-[300px]">
        <div key={step} className="animate-step-in">
          {step === 0 && (
            <div>
              <h2 className="mb-0 text-xl font-semibold text-white sm:text-2xl">
                How much do you need?
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Enter the amount you would like to borrow.
              </p>

              <label htmlFor="loanAmount" className="sr-only">
                Loan amount
              </label>
              <div
                className={`mt-6 flex items-center gap-3 rounded-2xl border bg-slate-900/60 px-4 py-3 transition focus-within:border-fuchsia-500/70 focus-within:ring-2 focus-within:ring-fuchsia-500/20 ${
                  error ? "border-red-500/60" : "border-white/10"
                }`}
              >
                <span className="text-2xl font-semibold text-slate-400">₹</span>
                <input
                  id="loanAmount"
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  placeholder="5,00,000"
                  value={amount}
                  onChange={(event) => handleAmountChange(event.target.value)}
                  className="w-full bg-transparent text-2xl font-semibold text-white outline-none placeholder:text-slate-600"
                />
              </div>
              {Number(amount) > 0 && (
                <p className="mt-2 text-xs text-slate-500">
                  You plan to borrow {formatCurrency(Number(amount))}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {AMOUNT_PRESETS.map((preset) => {
                  const isActive = amount === String(preset.value);
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => {
                        setAmount(String(preset.value));
                        setError(null);
                      }}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        isActive
                          ? "border-fuchsia-500/60 bg-fuchsia-500/15 text-fuchsia-200"
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="mb-0 text-xl font-semibold text-white sm:text-2xl">
                What&apos;s your interest rate?
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Enter the annual interest rate offered on your loan.
              </p>

              <label htmlFor="interestRate" className="sr-only">
                Interest rate
              </label>
              <div
                className={`mt-6 flex items-center gap-3 rounded-2xl border bg-slate-900/60 px-4 py-3 transition focus-within:border-fuchsia-500/70 focus-within:ring-2 focus-within:ring-fuchsia-500/20 ${
                  error ? "border-red-500/60" : "border-white/10"
                }`}
              >
                <input
                  id="interestRate"
                  type="text"
                  inputMode="decimal"
                  autoFocus
                  placeholder="9.5"
                  value={rate}
                  onChange={(event) => handleRateChange(event.target.value)}
                  className="w-full bg-transparent text-2xl font-semibold text-white outline-none placeholder:text-slate-600"
                />
                <span className="text-xl font-semibold text-slate-400">%</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Typical personal loan rates range from 8% to 15% per annum.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {RATE_PRESETS.map((preset) => {
                  const isActive = rate === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setRate(preset);
                        setError(null);
                      }}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        isActive
                          ? "border-fuchsia-500/60 bg-fuchsia-500/15 text-fuchsia-200"
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                      }`}
                    >
                      {preset}%
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="mb-0 text-xl font-semibold text-white sm:text-2xl">
                Choose a repayment tenure
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Drag the slider to set how long you will take to repay.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                <div className="flex items-end justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {tenure}
                    </span>
                    <span className="text-sm text-slate-400">
                      {tenure === 1 ? "year" : "years"}
                    </span>
                  </div>
                  <span className="rounded-full bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-300">
                    {tenure * 12} months
                  </span>
                </div>

                <label htmlFor="tenure" className="sr-only">
                  Loan tenure in years
                </label>
                <input
                  id="tenure"
                  type="range"
                  min={MIN_TENURE}
                  max={MAX_TENURE}
                  step={1}
                  value={tenure}
                  onChange={(event) => setTenure(Number(event.target.value))}
                  className="range-fuchsia mt-6 w-full"
                  style={
                    {
                      "--range-progress": `${
                        ((tenure - MIN_TENURE) /
                          (MAX_TENURE - MIN_TENURE)) *
                        100
                      }%`,
                    } as CSSProperties
                  }
                />

                <div className="mt-3 flex justify-between text-xs text-slate-500">
                  <span>{MIN_TENURE} year</span>
                  <span>{MAX_TENURE} years</span>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                A longer tenure lowers your monthly EMI, but you pay more
                interest overall.
              </p>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="mb-0 text-xl font-semibold text-white sm:text-2xl">
                Review your details
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Make sure everything looks right. Tap edit to change a value.
              </p>

              <div className="mt-6 space-y-2.5">
                {reviewRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="text-sm text-slate-400">{row.label}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-white">
                        {row.value}
                      </span>
                      <button
                        type="button"
                        onClick={() => goTo(row.step)}
                        className="text-xs font-medium text-fuchsia-400 transition hover:text-fuchsia-300"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Summary result={result} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inline validation */}
      <div className="mt-4 min-h-5" aria-live="polite">
        {error && (
          <p className="flex items-center gap-1.5 text-sm text-red-400">
            <AlertIcon />
            {error}
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/60 disabled:invisible"
        >
          <ArrowLeft />
          Back
        </button>

        {isReview ? (
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/60"
          >
            <RestartIcon />
            Start over
          </button>
        ) : (
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-600/20 transition hover:from-fuchsia-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:scale-[0.98]"
          >
            Continue
            <ArrowRight />
          </button>
        )}
      </div>
    </form>
  );
};

export default Form;
