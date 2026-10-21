/*
Program: 03 - indexes
Difficulty: Easy
Feature: String matchAll
Edition: ES2020
Concept: indexes
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: indexes.
*/

console.log([..."a a".matchAll(/a/g)].map((m) => m.index).join(","));
/*
Expected Output:

0,2
*/
