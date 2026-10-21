/*
Program: 02 - in
Difficulty: Easy
Feature: Additional Operators
Edition: ES1+
Concept: in
What you will learn:
Demonstrate property, unary, bitwise, and compound-assignment operators. Focus: in.
*/

const x = Object.create({ a: 1 });
console.log("a" in x, Object.hasOwn(x, "a"));
/*
Expected Output:

true false
*/
