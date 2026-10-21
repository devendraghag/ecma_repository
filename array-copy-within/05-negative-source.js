/*
Program: 05 - negative source
Difficulty: Medium
Feature: Array copyWithin
Edition: ES2015
Concept: negative source
What you will learn:
Copy an array range inside the same array without changing length. Focus: negative source.
*/

console.log([1, 2, 3, 4].copyWithin(0, -2).join(","));
/*
Expected Output:

3,4,3,4
*/
