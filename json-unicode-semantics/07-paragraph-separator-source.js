/*
Program: 07 - paragraph separator source
Difficulty: Hard
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: paragraph separator source
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: paragraph separator source.
*/

const separator = String.fromCharCode(0x2029);
const f = new Function('return "a' + separator + 'b";');
console.log(f().length);
/*
Expected Output:

3
*/
