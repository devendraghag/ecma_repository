/*
Program: 01 - lone high surrogate
Difficulty: Easy
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: lone high surrogate
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: lone high surrogate.
*/

console.log(JSON.stringify("\ud800"));
/*
Expected Output:

"\ud800"
*/
