/*
Program: 04 - roundtrip
Difficulty: Medium
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: roundtrip
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: roundtrip.
*/

const s = "\ud800";
console.log(JSON.parse(JSON.stringify(s)) === s);
/*
Expected Output:

true
*/
