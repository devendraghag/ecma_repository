/*
Program: 03 - prefix
Difficulty: Easy
Feature: Number Parsing
Edition: ES1+
Concept: prefix
What you will learn:
Compare prefix parsers, radix selection, and coercive global predicates. Focus: prefix.
*/

console.log(parseInt("42px", 10), Number.isNaN(Number("42px")));
/*
Expected Output:

42 true
*/
