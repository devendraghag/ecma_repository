/*
Program: 06 - typed array callback methods
Difficulty: Medium
Feature: Array and Typed Array Method Gaps
Edition: ES5–ES2026
Concept: typed array callback methods
What you will learn:
Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples. Focus: typed array callback methods.
*/

const a = new Uint8Array([1, 2, 3]);
let total = 0;
a.forEach((n) => (total += n));
console.log(
    a.map((n) => n * 2).join(","),
    a.filter((n) => n > 1).join(","),
    a.every((n) => n > 0),
    a.some((n) => n === 2),
    total
);
/*
Expected Output:

2,4,6 2,3 true true 6
*/
