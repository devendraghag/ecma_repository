/*
Program: 02 - keys vs names
Difficulty: Easy
Feature: Object Inspection
Edition: ES3–ES2017
Concept: keys vs names
What you will learn:
Inspect names, descriptors, ownership, enumerability, and prototypes. Focus: keys vs names.
*/

const x = Object.defineProperty({ a: 1 }, "hidden", { value: 2 });
console.log(Object.keys(x).length, Object.getOwnPropertyNames(x).length);
/*
Expected Output:

1 2
*/
