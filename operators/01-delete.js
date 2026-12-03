/*
Program: 01 - delete
Difficulty: Easy
Feature: Additional Operators
Edition: ES1+
Concept: delete
What you will learn:
Demonstrate property, unary, bitwise, and compound-assignment operators. Focus: delete.
*/

const x = { a: 1 };
console.log(delete x.a, Object.hasOwn(x, "a"));
/*
Expected Output:

true false
*/
