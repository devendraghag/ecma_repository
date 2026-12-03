/*
Program: 02 - arrow source
Difficulty: Easy
Feature: Function toString
Edition: ES2019
Concept: arrow source
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: arrow source.
*/

const f = (n) => n * 2;
console.log(f.toString().includes("=>"));
/*
Expected Output:

true
*/
