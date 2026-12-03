/*
Program: 06 - string pattern
Difficulty: Medium
Feature: String matchAll
Edition: ES2020
Concept: string pattern
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: string pattern.
*/

console.log([..."aba".matchAll("a")].length);
/*
Expected Output:

2
*/
