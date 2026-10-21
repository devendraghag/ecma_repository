/*
Program: 09 - identity
Difficulty: Hard
Feature: Array Index Searches
Edition: ES5
Concept: identity
What you will learn:
Search exact values forward and backward with strict equality. Focus: identity.
*/

const x = {};
console.log([x].indexOf(x), [x].indexOf({}));
/*
Expected Output:

0 -1
*/
