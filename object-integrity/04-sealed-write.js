/*
Program: 04 - sealed write
Difficulty: Medium
Feature: Object Integrity
Edition: ES5
Concept: sealed write
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: sealed write.
*/

const x = Object.seal({ a: 1 });
x.a = 2;
console.log(x.a);
/*
Expected Output:

2
*/
