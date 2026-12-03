/*
Program: 01 - newline
Difficulty: Easy
Feature: RegExp dotAll
Edition: ES2018
Concept: newline
What you will learn:
Allow dot to match line terminators with the s flag. Focus: newline.
*/

const pattern = new RegExp("a.b", "s");
console.log(pattern.test("a\nb"));
/*
Expected Output:

true
*/
