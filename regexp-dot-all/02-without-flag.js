/*
Program: 02 - without flag
Difficulty: Easy
Feature: RegExp dotAll
Edition: ES2018
Concept: without flag
What you will learn:
Allow dot to match line terminators with the s flag. Focus: without flag.
*/

const pattern = new RegExp("a.b", "");
console.log(pattern.test("a\nb"));
/*
Expected Output:

false
*/
