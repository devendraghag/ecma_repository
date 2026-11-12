/*
Program: 09 - typed array iterator methods
Difficulty: Hard
Feature: Array and Typed Array Method Gaps
Edition: ES5–ES2026
Concept: typed array iterator methods
What you will learn:
Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples. Focus: typed array iterator methods.
*/

const a = new Uint8Array([4, 5]);
console.log(
    [...a.keys()].join(","),
    [...a.entries()].map((pair) => pair.join(":")).join(","),
    [...a.values()].join(",")
);
/*
Expected Output:

0,1 0:4,1:5 4,5
*/
