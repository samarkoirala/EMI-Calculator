const form = document.getElementById("emi-form");
const principalInput = document.getElementById("principal");
const rateInput = document.getElementById("rate");
const tenureInput = document.getElementById("tenure");
const resetBtn = document.getElementById("reset-btn");

const emiValue = document.getElementById("emi-value");
const interestValue = document.getElementById("interest-value");
const totalValue = document.getElementById("total-value");
const errorMsg = document.getElementById("error-msg");

function formatCurrency(value) {
  return new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 2,
  }).format(value);
}

function calculateEmi(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emiNoInterest = principal / months;
    const totalPaymentNoInterest = principal;
    return {
      emi: emiNoInterest,
      totalPayment: totalPaymentNoInterest,
      totalInterest: 0,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalPayment, totalInterest };
}

function resetResults() {
  emiValue.textContent = "-";
  interestValue.textContent = "-";
  totalValue.textContent = "-";
  errorMsg.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMsg.textContent = "";

  const principal = Number(principalInput.value);
  const annualRate = Number(rateInput.value);
  const years = Number(tenureInput.value);

  if (!principal || principal <= 0 || annualRate < 0 || !years || years <= 0) {
    resetResults();
    errorMsg.textContent = "Please enter valid values for all fields.";
    return;
  }

  const { emi, totalPayment, totalInterest } = calculateEmi(principal, annualRate, years);

  emiValue.textContent = formatCurrency(emi);
  interestValue.textContent = formatCurrency(totalInterest);
  totalValue.textContent = formatCurrency(totalPayment);
});

resetBtn.addEventListener("click", () => {
  form.reset();
  resetResults();
});
