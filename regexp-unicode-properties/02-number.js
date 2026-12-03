/*
Program: 02 - number
Difficulty: Easy
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: number
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: number.
*/

const pattern = new RegExp("^\\p{Number}+$", "u");
console.log(pattern.test("123"));
/*
Expected Output:

true
*/
