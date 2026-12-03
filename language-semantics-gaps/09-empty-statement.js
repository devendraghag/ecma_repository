/*
Program: 09 - empty statement
Difficulty: Hard
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: empty statement
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: empty statement.
*/

let count = 0;
for (let i = 0; i < 3; i++);
console.log(count);
/*
Expected Output:

0
*/
