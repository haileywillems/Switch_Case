//Create a program that asks the user for a coffee size (small, medium, large, extra large) and displays the corresponding price using a switch statement.

const prompt = require('prompt-sync')();

let coffeeSize=prompt("Enter coffee size here: ")

switch(coffeeSize){
    case "small":
        price=2.50
        break;
    case "medium":
        price=3.5
        break;
    case "large":
        price=4.25
        break;
    case "extra large":
        price=5
        break;
    default:
        price="Size invalid"
}
console.log("For a " + coffeeSize + " coffee, the price is $" + price) 