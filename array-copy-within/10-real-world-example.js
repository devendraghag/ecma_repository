/*
Program: 10 - window update
Difficulty: Real-world / Interview
Feature: Array copyWithin
Edition: ES2015
Concept: window update
What you will learn:
Copy an array range inside the same array without changing length. Focus: window update.
*/

const a = [10, 20, 30, 40];
a.copyWithin(0, 2, 4);
console.log(a.slice(0, 2).join(","));
/*
Expected Output:

30,40
*/
