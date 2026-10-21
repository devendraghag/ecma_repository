/*
Program: 08 - original state
Difficulty: Hard
Feature: String matchAll
Edition: ES2020
Concept: original state
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: original state.
*/

const p = /a/g;
p.lastIndex = 1;
console.log([..."aaa".matchAll(p)].length, p.lastIndex);
/*
Expected Output:

2 1
*/
