/*
Program: 09 - spread comparison
Difficulty: Hard
Feature: Function apply
Edition: ES3
Concept: spread comparison
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: spread comparison.
*/

const a = [3, 8];
console.log(Math.max.apply(null, a) === Math.max(...a));
/*
Expected Output:

true
*/
