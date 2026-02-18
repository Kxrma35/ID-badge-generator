let name = prompt("Enter your name:");
let birthYear = Number(prompt("Enter year of birth:"));

name = name.trim()

let age = 2026 - birthYear;

let employee = {
    name: name,
    age: age
};

console.log(employee);
