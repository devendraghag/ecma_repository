/*
Program: 07 - root
Difficulty: Hard
Feature: JSON parse
Edition: ES5
Concept: root
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: root.
*/

console.log(JSON.parse("5", (k, v) => (k === "" ? v + 1 : v)));
/*
Expected Output:

6
*/
