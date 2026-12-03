/*
Program: 09 - surrogate record
Difficulty: Hard
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: surrogate record
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: surrogate record.
*/

console.log(JSON.stringify({ value: "\ud800" }));
/*
Expected Output:

{"value":"\ud800"}
*/
