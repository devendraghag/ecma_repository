/*
Program: 05 - configurable
Difficulty: Medium
Feature: Property Descriptors
Edition: ES5
Concept: configurable
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: configurable.
*/

const x = Object.defineProperty({}, "id", { value: 1, configurable: true });
console.log(delete x.id);
/*
Expected Output:

true
*/
