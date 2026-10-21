/*
Program: 09 - capture preceding digit
Difficulty: Hard
Feature: RegExp Lookbehind
Edition: ES2018
Concept: capture preceding digit
What you will learn:
Match based on preceding text without consuming that prefix. Focus: capture preceding digit.
*/

const pattern = new RegExp("(?<=\\d)px", "");
console.log(pattern.test("20px"));
/*
Expected Output:

true
*/
