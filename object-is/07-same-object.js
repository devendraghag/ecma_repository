/*
Program: 07 - same object
Difficulty: Hard
Feature: Object is
Edition: ES2015
Concept: same object
What you will learn:
Compare SameValue equality with strict equality. Focus: same object.
*/

const x = {};
console.log(Object.is(x, x));
/*
Expected Output:

true
*/
