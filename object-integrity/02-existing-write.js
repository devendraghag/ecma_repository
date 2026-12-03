/*
Program: 02 - existing write
Difficulty: Easy
Feature: Object Integrity
Edition: ES5
Concept: existing write
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: existing write.
*/

const x = Object.preventExtensions({ a: 1 });
x.a = 2;
console.log(x.a);
/*
Expected Output:

2
*/
