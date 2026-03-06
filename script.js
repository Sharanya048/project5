// -------------------------
// Mobile Menu Toggle
// -------------------------

const toggle = document.querySelector('.mobile-toggle');
const menu = document.querySelector('#menu');

toggle?.addEventListener('click', () => {
  const isOpen = menu.style.display === 'flex';
  menu.style.display = isOpen ? 'none' : 'flex';
  menu.style.flexDirection = 'column';
});


// -------------------------
// Modal Controls
// -------------------------

const modal = document.getElementById('applyModal');

const openButtons = [
  document.getElementById('applyBtn'),
  document.getElementById('applyBtn2')
];

const closeButtons = [
  document.getElementById('closeModal'),
  document.getElementById('cancelModal')
];

openButtons.forEach(btn => 
  btn?.addEventListener('click', () => modal.style.display = 'flex')
);

closeButtons.forEach(btn =>
  btn?.addEventListener('click', () => modal.style.display = 'none')
);

// Close when clicking outside modal
modal?.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});


// -------------------------
// EMI Calculator
// -------------------------

const amountEl  = document.getElementById('amount');
const rateEl    = document.getElementById('rate');
const monthsEl  = document.getElementById('months');
const resultEl  = document.getElementById('result');

const calcBtn   = document.getElementById('calcBtn');
const resetBtn  = document.getElementById('resetBtn');

calcBtn?.addEventListener('click', () => {
  const principal = parseFloat(amountEl.value);
  const rate      = parseFloat(rateEl.value) / 12 / 100;
  const months    = parseInt(monthsEl.value);

  if (!principal || !rate || !months) {
    resultEl.innerHTML = `<strong>Please enter valid values.</strong>`;
    return;
  }

  const emi = principal * rate * Math.pow(1 + rate, months) /
             (Math.pow(1 + rate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  resultEl.innerHTML = `
    <strong>EMI:</strong> ₹${emi.toFixed(2)}<br/>
    <strong>Total Interest:</strong> ₹${totalInterest.toFixed(2)}<br/>
    <strong>Total Payment:</strong> ₹${totalPayment.toFixed(2)}<br/>
  `;
});

resetBtn?.addEventListener('click', () => {
  amountEl.value = '';
  rateEl.value = '';
  monthsEl.value = '';

  resultEl.innerHTML = `
    <strong>EMI:</strong> —<br/>
    <strong>Total Interest:</strong> —<br/>
    <strong>Total Payment:</strong> —<br/>
  `;
});
