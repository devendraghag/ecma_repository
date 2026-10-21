/*
Program: 04 - predicate
Difficulty: Medium
Feature: Object Prototypes
Edition: ES1+
Concept: predicate
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: predicate.
*/

const p = {};
console.log(p.isPrototypeOf(Object.create(p)));
/*
Expected Output:

true
*/
