/*
Program: 09 - holes copied
Difficulty: Hard
Feature: Array copyWithin
Edition: ES2015
Concept: holes copied
What you will learn:
Copy an array range inside the same array without changing length. Focus: holes copied.
*/

const a = [1, , 3];
a.copyWithin(0, 1, 2);
console.log(0 in a, a.length);
/*
Expected Output:

false 3
*/
