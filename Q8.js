//Create a program that computes the total parking fee based on vehicle type and hours parked.

const prompt = require('prompt-sync')();

let vehicle=prompt("What type of vehicle do you have? : ")
let parkHours=parseInt(prompt("How many hours parked? : "))

switch(vehicle){
    case "motorcycle":
        money=2
        break;
    case "car":
        money=3
        break;
    case "suv":
        money=4
        break;
    case "truck":
        money=5
        break;
    default:
        money="invalid vehicle"
}
if(parkHours>=5){
    flatFee=10
}
else{
    flatFee=0
}


let total=parkHours*money
let newTotal=total+flatFee
console.log("Because you are parking a " +vehicle+ " for " +parkHours+ " hours, you will be paying $" +total+ " with a fee of $" +flatFee+ ". Bringing your new total to $" +newTotal)