/*
Program: 07 - named capture
Difficulty: Hard
Feature: String matchAll
Edition: ES2020
Concept: named capture
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: named capture.
*/

const m = [..."ORD-42".matchAll(/ORD-(?<id>\d+)/g)][0];
console.log(m.groups.id);
/*
Expected Output:

42
*/
