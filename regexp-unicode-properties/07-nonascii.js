/*
Program: 07 - nonascii
Difficulty: Hard
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: nonascii
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: nonascii.
*/

const pattern = new RegExp("^\\p{ASCII}+$", "u");
console.log(pattern.test("é"));
/*
Expected Output:

false
*/
