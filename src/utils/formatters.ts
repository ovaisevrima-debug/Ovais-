export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const calculateMortgage = (
  homePrice: number,
  downPaymentPercent: number = 20,
  interestRate: number = 6.5,
  loanTermYears: number = 30,
  propertyTaxRate: number = 1.2,
  homeInsuranceAnnual: number = 1800,
  hoaMonthly: number = 250
) => {
  const downPayment = (homePrice * downPaymentPercent) / 100;
  const principal = homePrice - downPayment;
  const monthlyInterestRate = interestRate / 100 / 12;
  const totalPayments = loanTermYears * 12;

  let monthlyPrincipalAndInterest = 0;
  if (monthlyInterestRate > 0) {
    monthlyPrincipalAndInterest =
      (principal *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalPayments))) /
      (Math.pow(1 + monthlyInterestRate, totalPayments) - 1);
  } else {
    monthlyPrincipalAndInterest = principal / totalPayments;
  }

  const monthlyPropertyTax = (homePrice * (propertyTaxRate / 100)) / 12;
  const monthlyInsurance = homeInsuranceAnnual / 12;

  const totalMonthly =
    monthlyPrincipalAndInterest + monthlyPropertyTax + monthlyInsurance + hoaMonthly;

  return {
    downPayment,
    principal,
    monthlyPrincipalAndInterest: Math.round(monthlyPrincipalAndInterest),
    monthlyPropertyTax: Math.round(monthlyPropertyTax),
    monthlyInsurance: Math.round(monthlyInsurance),
    hoaMonthly: Math.round(hoaMonthly),
    totalMonthly: Math.round(totalMonthly)
  };
};
