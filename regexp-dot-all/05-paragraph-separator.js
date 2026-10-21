/*
Program: 05 - paragraph separator
Difficulty: Medium
Feature: RegExp dotAll
Edition: ES2018
Concept: paragraph separator
What you will learn:
Allow dot to match line terminators with the s flag. Focus: paragraph separator.
*/

const pattern = new RegExp("a.b", "s");
console.log(pattern.test("a b"));
/*
Expected Output:

true
*/
