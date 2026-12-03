/*
Program: 07 - shallow
Difficulty: Hard
Feature: Object Integrity
Edition: ES5
Concept: shallow
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: shallow.
*/

const x = Object.freeze({ nested: { a: 1 } });
x.nested.a = 9;
console.log(x.nested.a);
/*
Expected Output:

9
*/
