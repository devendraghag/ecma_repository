/*
Program: 01 - letter
Difficulty: Easy
Feature: RegExp Unicode Property Escapes
Edition: ES2018
Concept: letter
What you will learn:
Use Unicode categories and scripts instead of ASCII-only assumptions. Focus: letter.
*/

const pattern = new RegExp("^\\p{Letter}+$", "u");
console.log(pattern.test("é"));
/*
Expected Output:

true
*/
