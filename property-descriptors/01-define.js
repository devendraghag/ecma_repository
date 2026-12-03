/*
Program: 01 - define
Difficulty: Easy
Feature: Property Descriptors
Edition: ES5
Concept: define
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: define.
*/

const x = Object.defineProperty({}, "id", { value: 7 });
console.log(x.id);
/*
Expected Output:

7
*/
