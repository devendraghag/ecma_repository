/*
Program: 04 - typed array static from
Difficulty: Medium
Feature: Array and Typed Array Method Gaps
Edition: ES5–ES2026
Concept: typed array static from
What you will learn:
Demonstrate the remaining Array string conversions and important TypedArray methods that were missing dedicated examples. Focus: typed array static from.
*/

console.log(Uint8Array.from([2, 4], (n) => n * 2).join(","));
/*
Expected Output:

4,8
*/
