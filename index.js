// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();


const calculateMonthlyPayment = require("./mortgage")

console.log(`Monthly payment: RM${calculateMonthlyPayment(200000,5,30)}`)

