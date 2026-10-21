/*
Program: 02 - own keys
Difficulty: Easy
Feature: Object Prototypes
Edition: ES1+
Concept: own keys
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: own keys.
*/

const x = Object.create({ inherited: 1 });
x.own = 2;
console.log(Object.keys(x).join(","));
/*
Expected Output:

own
*/
