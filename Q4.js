//Ask for a file extension (.js, .py, .java, .cpp, .html) and display the programming language name.

const prompt = require('prompt-sync')();

let fileEx=prompt("Please enter your file extention here: ")

switch(fileEx){
    case ".js":
        language="JavaScript."
        break;
    case ".py":
        language="Python."
        break;
    case ".java":
        language="Java."
        break;
    case ".cpp":
        language="C++."
        break;
    case ".html":
        language="HTML (HyperText Markup Language)."
        break;
    default:
        language="Invalid File Extention."
}
console.log("For the file extention " + fileEx + " the language is " + language)