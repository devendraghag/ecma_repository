/*
Program: 03 - prototype
Difficulty: Easy
Feature: Object Prototypes
Edition: ES1+
Concept: prototype
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: prototype.
*/

const p = {};
console.log(Object.getPrototypeOf(Object.create(p)) === p);
/*
Expected Output:

true
*/
