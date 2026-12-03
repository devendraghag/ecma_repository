/*
Program: 03 - own url
Difficulty: Easy
Feature: import.meta
Edition: ES2020
Concept: own url
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: own url.
*/

console.log(Object.hasOwn(import.meta, "url"));
/*
Expected Output:

true
*/
