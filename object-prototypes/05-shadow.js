/*
Program: 05 - shadow
Difficulty: Medium
Feature: Object Prototypes
Edition: ES1+
Concept: shadow
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: shadow.
*/

const x = Object.create({ value: 1 });
x.value = 2;
console.log(x.value, Object.getPrototypeOf(x).value);
/*
Expected Output:

2 1
*/
