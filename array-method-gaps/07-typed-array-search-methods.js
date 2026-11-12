/*
Program: 07 - typed array search methods
Difficulty: Hard
Feature: Array and Typed Array Method Gaps
Edition: ES5–ES2026
Concept: typed array search methods
What you will learn:
Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples. Focus: typed array search methods.
*/

const a = new Uint8Array([3, 6, 3, 9]);
console.log(
    a.find((n) => n > 4),
    a.findIndex((n) => n === 9),
    a.includes(6),
    a.indexOf(3),
    a.lastIndexOf(3)
);
/*
Expected Output:

6 3 true 0 2
*/
