/*
Program: 07 - enumerable
Difficulty: Hard
Feature: Object Prototypes
Edition: ES1+
Concept: enumerable
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: enumerable.
*/

const x = Object.defineProperty({ a: 1 }, "hidden", { value: 2 });
console.log(x.propertyIsEnumerable("a"), x.propertyIsEnumerable("hidden"));
/*
Expected Output:

true false
*/
