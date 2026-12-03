/*
Program: 01 - own names
Difficulty: Easy
Feature: Object Inspection
Edition: ES3–ES2017
Concept: own names
What you will learn:
Inspect names, descriptors, ownership, enumerability, and prototypes. Focus: own names.
*/

const x = Object.defineProperty({ a: 1 }, "hidden", { value: 2 });
console.log(Object.getOwnPropertyNames(x).join(","));
/*
Expected Output:

a,hidden
*/
