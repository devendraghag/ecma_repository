/*
Program: 06 - same array
Difficulty: Medium
Feature: Array copyWithin
Edition: ES2015
Concept: same array
What you will learn:
Copy an array range inside the same array without changing length. Focus: same array.
*/

const a = [1, 2];
console.log(a.copyWithin(0, 1) === a);
/*
Expected Output:

true
*/
