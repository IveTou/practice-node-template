import { add, greet } from "./utils.ts";

const person = "John";
const age = 30;

console.log(greet(person));
console.log("Idade daqui a 5 anos:", add(age, 5));
