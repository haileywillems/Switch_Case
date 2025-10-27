//Create a program that calculates the total cost of a gym plan based on duration and monthly rate.

const prompt = require('prompt-sync')();

let type= prompt("Is your plan type monthly, quarterly, semi-annual, or annual? : ");
let rate= parseInt(prompt("What is your monthly rate? : "));

switch(type){
    case "monthly":
        month=1
        discount=0
        break;
    case "quarterly":
        month=3
        discount=5
        break;
    case "semi-annual":
        month=6
        discount=10
        break;
    case "annual":
        month=12
        discount=20
        break;
    default:
        console.log("Invalid.");
}
originalCost=month*rate;
discountAmount=originalCost*(discount/100);
finalCost=originalCost-discountAmount;
console.log("Your total is " + finalCost);