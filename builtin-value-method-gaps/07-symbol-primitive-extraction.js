/*
Program: 07 - symbol primitive extraction
Difficulty: Hard
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: symbol primitive extraction
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: symbol primitive extraction.
*/

const s = Object(Symbol("key"));
console.log(s.valueOf().description);
/*
Expected Output:

key
*/
