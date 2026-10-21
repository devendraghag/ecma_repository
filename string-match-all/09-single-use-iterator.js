/*
Program: 09 - single-use iterator
Difficulty: Hard
Feature: String matchAll
Edition: ES2020
Concept: single-use iterator
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: single-use iterator.
*/

const it = "aa".matchAll(/a/g);
console.log([...it].length, [...it].length);
/*
Expected Output:

2 0
*/
