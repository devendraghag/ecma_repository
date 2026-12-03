/*
Program: 02 - lone low surrogate
Difficulty: Easy
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: lone low surrogate
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: lone low surrogate.
*/

console.log(JSON.stringify("\udfff"));
/*
Expected Output:

"\udfff"
*/
