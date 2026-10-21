/*
Program: 06 - multiple
Difficulty: Medium
Feature: Property Descriptors
Edition: ES5
Concept: multiple
What you will learn:
Control writable, enumerable, configurable, and accessor attributes. Focus: multiple.
*/

const x = Object.defineProperties({}, { a: { value: 1 }, b: { value: 2 } });
console.log(x.a + x.b);
/*
Expected Output:

3
*/
