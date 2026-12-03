/*
Program: 09 - constructor prototype
Difficulty: Hard
Feature: Object Prototypes
Edition: ES1+
Concept: constructor prototype
What you will learn:
Follow prototype lookup, ownership, shadowing, and null-prototype dictionaries. Focus: constructor prototype.
*/

function User() {}
const x = new User();
console.log(Object.getPrototypeOf(x) === User.prototype);
/*
Expected Output:

true
*/
