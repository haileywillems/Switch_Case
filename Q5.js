//Create a program that calculates an employee’s bonus and total salary based on their level in the company.
//1. Ask the user to enter their employee level (junior, mid, senior, or lead).
//2. Ask the user to enter their base salary (for example, $50,000).
//3. Use a switch statement to determine the bonus percentage based on the level:1. Ask the user to enter their employee level (junior, mid, senior, or lead).

const prompt = require('prompt-sync')();

let level=prompt("Please enter your employee level here: ")
let baseSalary=parseInt(prompt("Please enter your base salary here: $"))

switch(level){
    case "junior":
        bonus=0.05
        break;
    case "mid":
        bonus=0.10
        break;
    case "senior":
        bonus=0.15
        break;
    case "lead":
        bonus=0.20
        break;
    default:
        bonus="Invalid employee level"
}
console.log("Because your level is "+level+" you get a " +bonus*100+ "% bonus")
let endSalary=baseSalary+(baseSalary*bonus)
console.log("Your new salary is $" +endSalary)