//Prompt the user to enter a month name and use a switch statement to determine and display which season it belongs to.

const prompt = require('prompt-sync')();

let month=prompt("Enter the month here: ")

switch(month){
    case "december":
    case "january":
    case "february":
        season="winter"
        break;
    case "march":
    case "april":
    case "may":
        season="Spring"
        break;
    case "june":
    case "july":
    case "august":
        season="Summer"
        break;
    case "september":
    case "october":
    case "november":
        season="Fall"
        break;
    default:
        season="Invalid month"
}
console.log("Because the month is " + month + " the season is " + season)