/*
Program: 03 - valid pair
Difficulty: Easy
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: valid pair
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: valid pair.
*/

console.log(JSON.stringify("😀"));
/*
Expected Output:

"😀"
*/
