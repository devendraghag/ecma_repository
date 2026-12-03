/*
Program: 06 - descriptor
Difficulty: Medium
Feature: Reflect
Edition: ES2015
Concept: descriptor
What you will learn:
Use explicit reflection operations with predictable return values. Focus: descriptor.
*/

const x = {};
console.log(
    Reflect.defineProperty(x, "a", { value: 7 }),
    Reflect.getOwnPropertyDescriptor(x, "a").value
);
/*
Expected Output:

true 7
*/
