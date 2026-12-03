/*
Program: 04 - enumerable
Difficulty: Medium
Feature: Property Descriptors
Edition: ES5
Concept: enumerable
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: enumerable.
*/

const x = Object.defineProperty({}, "id", { value: 1, enumerable: true });
console.log(Object.keys(x).join(","));
/*
Expected Output:

id
*/
