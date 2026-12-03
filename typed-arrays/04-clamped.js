/*
Program: 04 - clamped
Difficulty: Medium
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: clamped
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: clamped.
*/

console.log(
    new Uint8ClampedArray([-1, 300])[0],
    new Uint8ClampedArray([-1, 300])[1]
);
/*
Expected Output:

0 255
*/
