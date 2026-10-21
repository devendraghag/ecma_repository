/*
Program: 10 - numeric kinds
Difficulty: Real-world / Interview
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: numeric kinds
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: numeric kinds.
*/

console.log(
    new Int32Array([7])[0],
    new Uint32Array([7])[0],
    new Uint16Array([7])[0],
    new Float64Array([1.5])[0]
);
/*
Expected Output:

7 7 7 1.5
*/
