/*
Program: 07 - set
Difficulty: Hard
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: set
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: set.
*/

const a = new Uint8Array(3);
a.set([7, 8], 1);
console.log(a.join(","));
/*
Expected Output:

0,7,8
*/
