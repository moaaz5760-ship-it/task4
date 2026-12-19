 
 //Task  1
 
 let str = "There is a bomb in the car";

if (str.toLowerCase().includes("bomb")) {
    console.log("Duck!!!");
} else {
    console.log("There is no bomb, relax.");
} 


// task  2

let word = "automation";
let prefix = "auto-";
let suffix = "-tion";

prefix = prefix.slice(0, -1);
suffix = suffix.slice(1);

if (word.startsWith(prefix)) {
    console.log("Prefix:", true);
} else {
    console.log("Prefix:", false);
}

if (word.endsWith(suffix)) {
    console.log("Suffix:", true);
} else {
    console.log("Suffix:", false);
} 

// task 3 


let sentence = "I am finding Nemo in the ocean";

let words = sentence.split(" ");

let position = words.indexOf("Nemo");

if (position !== -1) {
    console.log("I found Nemo at " + (position + 1) + "!");
} else {
    console.log("I can't find Nemo :(");
} 

// task  4 

let names = ["moaaz", "AHMED", "ali"];

let result = names.map(name =>
    name[0].toUpperCase() + name.slice(1).toLowerCase()
);

console.log(result);