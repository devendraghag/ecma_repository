/*
Program: 02 - defaults
Difficulty: Easy
Feature: Property Descriptors
Edition: ES5
Concept: defaults
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: defaults.
*/

const x = Object.defineProperty({}, "id", { value: 7 });
const d = Object.getOwnPropertyDescriptor(x, "id");
console.log(d.writable, d.enumerable, d.configurable);
/*
Expected Output:

false false false
*/
