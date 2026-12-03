/*
Program: 09 - toString comparison
Difficulty: Hard
Feature: Symbol description
Edition: ES2019
Concept: toString comparison
What you will learn:
Read optional descriptive labels without treating them as symbol identity. Focus: toString comparison.
*/

const s = Symbol("id");
console.log(s.description, String(s));
/*
Expected Output:

id Symbol(id)
*/
