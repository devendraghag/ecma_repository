/*
Program: 08 - extensibility
Difficulty: Hard
Feature: Reflect
Edition: ES2015
Concept: extensibility
What you will learn:
Use explicit reflection operations with predictable return values. Focus: extensibility.
*/

const x = {};
console.log(
    Reflect.preventExtensions(x),
    Reflect.isExtensible(x),
    Reflect.set(x, "a", 1)
);
/*
Expected Output:

true false false
*/
