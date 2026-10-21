/*
Program: 07 - append
Difficulty: Hard
Feature: Function apply
Edition: ES3
Concept: append
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: append.
*/

const a = [1];
Array.prototype.push.apply(a, [2, 3]);
console.log(a.join(","));
/*
Expected Output:

1,2,3
*/
