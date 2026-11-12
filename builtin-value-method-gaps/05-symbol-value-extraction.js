/*
Program: 05 - symbol value extraction
Difficulty: Medium
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: symbol value extraction
What you will learn:
Show explicit primitive extraction and conversion methods across common ECMAScript built-ins. Focus: symbol value extraction.
*/

const s = Object(Symbol("key"));
console.log(s.valueOf().description);
/*
Expected Output:

key
*/
