/*
Program: 10 - validated whole input
Difficulty: Real-world / Interview
Feature: Number Parsing
Edition: ES1+
Concept: validated whole input
What you will learn:
Compare prefix parsers, radix selection, and coercive global predicates. Focus: validated whole input.
*/

const n = Number("25");
console.log(Number.isInteger(n) && n > 0 ? n : "INVALID");
/*
Expected Output:

25
*/
