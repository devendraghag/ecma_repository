/*
Program: 08 - subarray shared
Difficulty: Hard
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: subarray shared
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: subarray shared.
*/

const a = new Uint8Array([1, 2, 3]);
const b = a.subarray(1);
b[0] = 9;
console.log(a.join(","));
/*
Expected Output:

1,9,3
*/
