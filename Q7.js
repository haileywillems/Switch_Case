//Create a program that converts USD to another currency using sample conversion rates.

const prompt = require('prompt-sync')();

let money=parseInt(prompt("Enter amount of USD: $"))
let newCurrency= prompt("Please enter desired currency: ")

switch(newCurrency){
    case "EUR":
        final=0.93
        symbol="€"
        break;
    case "GBP":
        final=0.8
        symbol="£"
        break;
    case "JPY":
        final=150.2
        symbol="¥"
        break;
    case "AUD":
        final=1.52
        symbol="A$"
        break;
    default:
        final="invalid currency"
}
endingMoney=money+(final*money)
console.log("Because you want to convert $" +money+ " into " +newCurrency+ ", your new amount of money is " +symbol+endingMoney+ ".")