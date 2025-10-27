//Accept movie name and movie rating (G, PG, PG-13, R, NC-17) and display the appropriate audience guideline.

const prompt = require('prompt-sync')();

let movieName=prompt("Enter the name of the movie here: ")
let movieRating=prompt("Enter the movie rating here: ")

switch(movieRating){
    case "G":
        guide="All ages admitted."
        break;
    case "PG":
        guide="Some material may not be suitable for young children."
        break;
    case "PG-13":
        guide="Parents strongly cautioned. Some material may be inappropriate for children under 13."
        break;
13.
    case "R":
        guide="Anyone under 17 requires accompanying parent or adult guardian."
        break;
    case "NC-17":
        guide="Only people 18+ can see this movie."
        break;
    default:
        guide= "Invalid Movie Rating."
}
console.log("The movie " + movieName + " is rated " + movieRating + ". Please follow this guideline: " + guide)