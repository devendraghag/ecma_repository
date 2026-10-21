/*
Program: 08 - line separator JSON
Difficulty: Hard
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: line separator JSON
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: line separator JSON.
*/

const s = String.fromCharCode(0x2028);
console.log(JSON.parse(JSON.stringify(s)).charCodeAt(0));
/*
Expected Output:

8232
*/
