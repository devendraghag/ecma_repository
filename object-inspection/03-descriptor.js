/*
Program: 03 - descriptor
Difficulty: Easy
Feature: Object Inspection
Edition: ES3–ES2017
Concept: descriptor
What you will learn:
Inspect names, descriptors, ownership, enumerability, and prototypes. Focus: descriptor.
*/

console.log(Object.getOwnPropertyDescriptor({ a: 1 }, "a").writable);
/*
Expected Output:

true
*/
