/*
Program: 01 - all matches
Difficulty: Easy
Feature: String matchAll
Edition: ES2020
Concept: all matches
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: all matches.
*/

console.log([..."a1 b2".matchAll(/\d/g)].map((m) => m[0]).join(","));
/*
Expected Output:

1,2
*/
