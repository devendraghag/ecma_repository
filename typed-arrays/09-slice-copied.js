/*
Program: 09 - slice copied
Difficulty: Hard
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: slice copied
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: slice copied.
*/

const a = new Uint8Array([1, 2]);
const b = a.slice();
b[0] = 9;
console.log(a[0], b[0]);
/*
Expected Output:

1 9
*/
