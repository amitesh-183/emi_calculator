export const calculateEMI = (
  principal: number,
  annualRate: number,
  tenureYears: number,
) => {
  const months = tenureYears * 12;

  if (annualRate === 0) {
    return principal / months;
  }

  const monthlyRate = annualRate / 12 / 100;

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  return emi;
};
