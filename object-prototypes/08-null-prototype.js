/*
Program: 08 - null prototype
Difficulty: Hard
Feature: Object Prototypes
Edition: ES1+
Concept: null prototype
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: null prototype.
*/

const x = Object.create(null);
x.id = 1;
console.log(Object.getPrototypeOf(x), Object.hasOwn(x, "id"));
/*
Expected Output:

null true
*/
