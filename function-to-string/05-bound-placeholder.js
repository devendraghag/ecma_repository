/*
Program: 05 - bound placeholder
Difficulty: Medium
Feature: Function toString
Edition: ES2019
Concept: bound placeholder
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: bound placeholder.
*/

function f() {}
console.log(f.bind(null).toString().includes("[native code]"));
/*
Expected Output:

true
*/
