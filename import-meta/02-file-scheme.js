/*
Program: 02 - file scheme
Difficulty: Easy
Feature: import.meta
Edition: ES2020
Concept: file scheme
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: file scheme.
*/

console.log(import.meta.url.startsWith("file:"));
/*
Expected Output:

true
*/
