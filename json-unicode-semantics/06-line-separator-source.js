/*
Program: 06 - line separator source
Difficulty: Medium
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: line separator source
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: line separator source.
*/

const separator = String.fromCharCode(0x2028);
const f = new Function('return "a' + separator + 'b";');
console.log(f().length);
/*
Expected Output:

3
*/
