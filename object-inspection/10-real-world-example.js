/*
Program: 10 - symbol descriptors
Difficulty: Real-world / Interview
Feature: Object Inspection
Edition: ES3–ES2017
Concept: symbol descriptors
What you will learn:
Inspect names, descriptors, ownership, enumerability, and prototypes. Focus: symbol descriptors.
*/

const key = Symbol("id");
const d = Object.getOwnPropertyDescriptors({ [key]: 7 });
console.log(d[key].value, Reflect.ownKeys(d).length);
/*
Expected Output:

7 1
*/
