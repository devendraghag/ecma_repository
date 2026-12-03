/*
Program: 07 - case insensitive
Difficulty: Hard
Feature: RegExp Lookbehind
Edition: ES2018
Concept: case insensitive
What you will learn:
Match based on preceding text without consuming that prefix. Focus: case insensitive.
*/

const pattern = new RegExp("(?<=usd )42", "i");
console.log(pattern.test("USD 42"));
/*
Expected Output:

true
*/
