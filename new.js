/* ---------------------------
   MOBILE NAV (Optional Future Feature)
----------------------------*/
// If a mobile hamburger menu is added later:
// const mobileToggle = document.querySelector(".mobile-toggle");
// const navMenu = document.querySelector(".nav ul");

// mobileToggle?.addEventListener("click", () => {
//     navMenu.classList.toggle("open");
// });


/* ---------------------------
   FORM SUBMISSION (Frontend Only)
----------------------------*/
document.getElementById("applyForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Your application has been submitted. Our team will contact you shortly!");
    this.reset();
});


/* ---------------------------
   EMI CALCULATOR (Optional)
----------------------------*/
// Required fields must exist in the HTML if enabled
const amountEl = document.getElementById("amount");
const rateEl = document.getElementById("rate");
const monthsEl = document.getElementById("months");
const resultEl = document.getElementById("result");
const calcBtn = document.getElementById("calcBtn");

if (calcBtn) {
    calcBtn.addEventListener("click", () => {

        const P = +amountEl.value;
        const annualRate = +rateEl.value;
        const N = +monthsEl.value;

        if (!P || !annualRate || !N) {
            resultEl.innerHTML = "⚠ Please enter all values correctly.";
            return;
        }

        const R = annualRate / 12 / 100;

        const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
        const totalPayment = emi * N;
        const interestPayable = totalPayment - P;

        resultEl.innerHTML = `
            <strong>EMI:</strong> ₹${emi.toFixed(2)} <br>
            <strong>Total Interest:</strong> ₹${interestPayable.toFixed(2)} <br>
            <strong>Total Payment:</strong> ₹${totalPayment.toFixed(2)}
        `;
    });
}

document.getElementById("resetBtn")?.addEventListener("click", () => {
    amountEl.value = "";
    rateEl.value = "";
    monthsEl.value = "";
    resultEl.innerHTML = "—";
});






.
Personal Loans
Whether for a wedding, travel, medical emergency, or any personal need, our unsecured personal loans provide instant funds with minimal documentation and fast disbursal.
Personal Loans
Whether for a wedding, travel, medical emergency, or any personal need, our unsecured personal loans provide instant funds with minimal documentation and fast disbursal.
Home Loans
Turn your dream home into reality with our flexible and affordable home loan options. We offer competitive interest rates, quick approvals, and expert support throughout your home-buying journey.
Home Loans
Turn your dream home into reality with our flexible and affordable home loan options. We offer competitive interest rates, quick approvals, and expert support throughout your home-buying journey.
Business Loans
Fuel your business growth with customized loan solutions designed for entrepreneurs and enterprises. From working capital to expansion funding, we’ve got your business covered.
Business Loans
Fuel your business growth with customized loan solutions designed for entrepreneurs and enterprises. From working capital to expansion funding, we’ve got your business covered.
Mortgage Loans
Unlock the potential of your property by availing loans against it. We offer high-value mortgage loans with flexible repayment options and attractive interest rates.
Mortgage Loans
Unlock the potential of your property by availing loans against it. We offer high-value mortgage loans with flexible repayment options and attractive interest rates.
Student Loans
Invest in your future with our student loan services. We provide financial assistance for higher education in India and abroad, with flexible repayment terms and competitive interest rates.
Student Loans
Invest in your future with our student loan services. We provide financial assistance for higher education in India and abroad, with flexible repayment terms and competitive interest rates.
Balance Transfers
Transfer your existing loans to us and enjoy lower EMIs, better interest rates, and improved service. Our balance transfer solutions help reduce your financial burden with ease.
Balance Transfers
Transfer your existing loans to us and enjoy lower EMIs, better interest rates, and improved service. Our balance transfer solutions help reduce your financial burden with ease.