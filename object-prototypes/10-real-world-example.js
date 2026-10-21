/*
Program: 10 - safe dictionary
Difficulty: Real-world / Interview
Feature: Object Prototypes
Edition: ES1+
Concept: safe dictionary
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: safe dictionary.
*/

const x = Object.create(null);
x["__proto__"] = "stored";
console.log(x["__proto__"], Object.getPrototypeOf(x));
/*
Expected Output:

stored null
*/
