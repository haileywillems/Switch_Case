//Create a program that converts a temperature between Celsius and Fahrenheit.

const prompt = require('prompt-sync')();

let temp=parseInt(prompt("Enter the temperature value here: "))
let type= prompt("Is the conservation type C2F or F2C? : ")

switch(type){
    case "C2F":
        F=(temp*9/5)+32
        console.log(temp+" degrees celsius is " +F+ " degrees fahrenheit.")
        break;
    case "F2C":
        C=(temp-32)*5/9
        console.log(temp+" degrees fahrenheit is " +C+ " degrees celsius.")
        break;
    default:
        console.log("Invalid.")
}