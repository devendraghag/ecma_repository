/*
Program: 03 - writable
Difficulty: Easy
Feature: Property Descriptors
Edition: ES5
Concept: writable
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: writable.
*/

const x = Object.defineProperty({}, "n", { value: 1, writable: true });
x.n = 2;
console.log(x.n);
/*
Expected Output:

2
*/
