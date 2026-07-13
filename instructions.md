**Objective:** Create a simple coding exercise demonstrating how to create a module named `mortgage.js` and use it in an `index.js` file. The module should export a function to calculate the monthly mortgage payment based on the loan amount, interest rate, and loan term.

## Steps
1. Create a file named `mortgage.js`.
2. In `mortgage.js`, export a function named `calculateMonthlyPayment` that takes three parameters: `loanAmount`, `interestRate`, and `loanTerm`.
3. Inside the `calculateMonthlyPayment` function, implement the formula to calculate the monthly mortgage payment: `M = P * r * (1+r)^n / ((1+r)^n - 1)`, where `M` is the monthly payment, `P` is the loan amount, `r` is the monthly interest rate (annual interest rate divided by 12), and `n` is the total number of payments (loan term in months). Use the `**` operator instead of `Math.pow`.
4. Create an `index.js` file.
5. In `index.js`, import the `calculateMonthlyPayment` function from the `mortgage.js` module.
6. Calculate the monthly mortgage payment for a loan amount of 200,000, an annual interest rate of 5%, and a loan term of 30 years. Use the `calculateMonthlyPayment` function to perform the calculation.
7. Print the result using a template literal with the console.log statement. The output should display the monthly mortgage payment.

Output:
```
The monthly mortgage payment is: 1073.64
```

<details>
<summary>Full Code</summary>

`mortgage.js`
```javascript
function calculateMonthlyPayment(loanAmount, interestRate, loanTerm) {
  const monthlyInterestRate = interestRate / (12 * 100);
  const totalPayments = loanTerm * 12;

  const monthlyPayment = (
    loanAmount *
    monthlyInterestRate *
    (1 + monthlyInterestRate) ** totalPayments
  ) / ((1 + monthlyInterestRate) ** totalPayments - 1);

  return monthlyPayment.toFixed(2);
}

module.exports = calculateMonthlyPayment;
```

`index.js`
```javascript
const calculateMonthlyPayment = require('./mortgage');

const loanAmount = 200000;
const annualInterestRate = 5;
const loanTerm = 30;

const monthlyPayment = calculateMonthlyPayment(loanAmount, annualInterestRate, loanTerm);

console.log(`The monthly mortgage payment is: ${monthlyPayment}`);
```
</details>
---