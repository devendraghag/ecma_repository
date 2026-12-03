/*
Program: 08 - literal dollar
Difficulty: Hard
Feature: String replaceAll
Edition: ES2021
Concept: literal dollar
What you will learn:
Replace every occurrence using strings, global regexes, or callbacks. Focus: literal dollar.
*/

console.log("a".replaceAll("a", () => "$&"));
/*
Expected Output:

$&
*/
