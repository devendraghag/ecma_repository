/*
Program: 08 - mark
Difficulty: Hard
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: mark
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: mark.
*/

const pattern = new RegExp("\\p{Mark}", "u");
console.log(pattern.test("é"));
/*
Expected Output:

true
*/
