/*
Program: 02 - set
Difficulty: Easy
Feature: Reflect
Edition: ES2015
Concept: set
What you will learn:
Use explicit reflection operations with predictable return values. Focus: set.
*/

const x = {};
console.log(Reflect.set(x, "a", 2), x.a);
/*
Expected Output:

true 2
*/
