/*
Program: 09 - separator
Difficulty: Hard
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: separator
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: separator.
*/

const pattern = new RegExp("\\p{Separator}", "u");
console.log(pattern.test(" "));
/*
Expected Output:

true
*/
