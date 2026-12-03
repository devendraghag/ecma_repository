/*
Program: 04 - boolean wrapper truthiness
Difficulty: Medium
Feature: Language Semantics Edge Cases
Edition: ES1+
Concept: boolean wrapper truthiness
What you will learn:
Demonstrate selected lexical grammar, binding, wrapper, operator, and statement details that need focused coverage. Focus: boolean wrapper truthiness.
*/

const wrapped = new Boolean(false);
console.log(Boolean(wrapped), wrapped.valueOf());
/*
Expected Output:

true false
*/
