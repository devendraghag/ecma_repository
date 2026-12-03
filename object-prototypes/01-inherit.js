/*
Program: 01 - inherit
Difficulty: Easy
Feature: Object Prototypes
Edition: ES1+
Concept: inherit
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: inherit.
*/

const x = Object.create({ role: "USER" });
console.log(x.role);
/*
Expected Output:

USER
*/
