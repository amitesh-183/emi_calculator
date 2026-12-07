import { useMemo, useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import { calculateEMI } from "./utils/CalculateEmi";
import { DEFAULT_TENURE } from "./utils/constants";
import type { EmiResult } from "./types";

const App = () => {
  const [loanAmount, setLoanAmount] = useState<string>("");
  const [interestRate, setInterestRate] = useState<string>("");
  const [tenure, setTenure] = useState<number>(DEFAULT_TENURE);

  const result = useMemo<EmiResult | null>(() => {
    if (!loanAmount.trim() || !interestRate.trim()) {
      return null;
    }

    const principal = Number(loanAmount);
    const interest = Number(interestRate);

    if (!Number.isFinite(principal) || principal <= 0) {
      return null;
    }

    if (!Number.isFinite(interest) || interest < 0 || interest > 100) {
      return null;
    }

    if (!Number.isFinite(tenure) || tenure <= 0) {
      return null;
    }

    const emi = calculateEMI(principal, interest, tenure);
    const totalPayment = emi * tenure * 12;

    return {
      emi,
      principal,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }, [loanAmount, interestRate, tenure]);

  const handleRestart = () => {
    setLoanAmount("");
    setInterestRate("");
    setTenure(DEFAULT_TENURE);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 px-4 py-4 text-slate-100">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-fuchsia-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-600/15 blur-[100px]" />

      <div className="relative flex flex-col items-center">
        <Header />
        <main className="flex w-full flex-col items-center">
          <Form
            amount={loanAmount}
            setAmount={setLoanAmount}
            rate={interestRate}
            setRate={setInterestRate}
            tenure={tenure}
            setTenure={setTenure}
            result={result}
            onRestart={handleRestart}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
