import { formatCurrency } from "../utils/format";
import type { SummaryProps } from "../types";

const Summary = ({ result }: SummaryProps) => {
  if (!result) {
    return null;
  }

  const { emi, principal, totalInterest, totalPayment } = result;

  const principalShare =
    totalPayment > 0 ? (principal / totalPayment) * 100 : 0;
  const interestShare =
    totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  return (
    <div className="rounded-2xl border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-500/[0.08] via-transparent to-indigo-500/[0.06] p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Summary
        </h3>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
          Estimate
        </span>
      </div>

      <p className="mt-4 text-sm text-slate-400">Your monthly EMI</p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-emerald-400 sm:text-4xl">
        {formatCurrency(emi)}
      </p>

      <div className="mt-5 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-500"
          style={{ width: `${principalShare}%` }}
        />
        <div
          className="h-full bg-amber-400"
          style={{ width: `${interestShare}%` }}
        />
      </div>
      <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-fuchsia-500" />
          Principal {Math.round(principalShare)}%
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Interest {Math.round(interestShare)}%
        </span>
      </div>

      <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-slate-400">Principal amount</dt>
          <dd className="font-medium text-slate-200">
            {formatCurrency(principal)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-400">Total interest</dt>
          <dd className="font-medium text-amber-300">
            {formatCurrency(totalInterest)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-400">Total payment</dt>
          <dd className="font-semibold text-white">
            {formatCurrency(totalPayment)}
          </dd>
        </div>
      </dl>
    </div>
  );
};

export default Summary;
