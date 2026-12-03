/*
Program: 07 - length
Difficulty: Hard
Feature: Array copyWithin
Edition: ES2015
Concept: length
What you will learn:
Copy an array range inside the same array without changing length. Focus: length.
*/

const a = [1, 2, 3];
a.copyWithin(2, 0);
console.log(a.length);
/*
Expected Output:

3
*/
