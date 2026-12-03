/*
Program: 08 - JSON distinction
Difficulty: Hard
Feature: Object Literal Prototype
Edition: ES2015
Concept: JSON distinction
What you will learn:
Use the special __proto__ initializer and distinguish computed data properties. Focus: JSON distinction.
*/

const x = JSON.parse('{"__proto__":1}');
console.log(Object.hasOwn(x, "__proto__"));
/*
Expected Output:

true
*/
