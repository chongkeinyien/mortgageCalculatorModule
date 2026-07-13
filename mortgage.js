function calculateMonthlyPayment(loanAmount,interestRate,loanTerm){
  const monthlyInterestRate = (interestRate/12)/100
  const loanTermInMonth = loanTerm*12
  const monthlyPayment = loanAmount*monthlyInterestRate*((1+monthlyInterestRate)**loanTermInMonth)/((1+monthlyInterestRate)**loanTermInMonth - 1)
  return monthlyPayment.toFixed(2)
}

module.exports = calculateMonthlyPayment