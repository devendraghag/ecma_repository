/*
Program: 04 - negative target
Difficulty: Medium
Feature: Array copyWithin
Edition: ES2015
Concept: negative target
What you will learn:
Copy an array range inside the same array without changing length. Focus: negative target.
*/

console.log([1, 2, 3, 4].copyWithin(-2, 0, 2).join(","));
/*
Expected Output:

1,2,1,2
*/
