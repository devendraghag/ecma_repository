/*
Program: 03 - carriage return
Difficulty: Easy
Feature: RegExp dotAll
Edition: ES2018
Concept: carriage return
What you will learn:
Allow dot to match line terminators with the s flag. Focus: carriage return.
*/

const pattern = new RegExp("a.b", "s");
console.log(pattern.test("a\rb"));
/*
Expected Output:

true
*/
