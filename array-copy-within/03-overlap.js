/*
Program: 03 - overlap
Difficulty: Easy
Feature: Array copyWithin
Edition: ES2015
Concept: overlap
What you will learn:
Copy an array range inside the same array without changing length. Focus: overlap.
*/

console.log([1, 2, 3, 4].copyWithin(1, 0, 3).join(","));
/*
Expected Output:

1,1,2,3
*/
