//Create a program that calculates the total shipping cost based on the shipping zone and package weight in pounds (lb).
//1. Ask the user to enter the shipping zone (local, regional, national, or international).
//2. Ask the user to enter the package weight in pounds (lb).
//3. Use a switch statement to determine the rate per pound:

const prompt = require('prompt-sync')();

let zone=prompt("Enter in your shipping zone here: ");
let weight=parseInt(prompt("Enter in the wight of your package : "));

switch(zone){
    case "local":
        rate=2.5
        break;
    case "regional":
        rate=3.5
        break;
    case "national":
        rate=5
        break;
    case "international":
        rate=10
        break;
    default:
        rate="Invalid Zone Name"
}
console.log("Because your package is shipping " +zone+ ", your rate will be $" +rate+ " per pound.")
console.log("Your total shipping cost is $" +rate*weight+ ".")