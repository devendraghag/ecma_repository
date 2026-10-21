/*
Program: 05 - same object
Difficulty: Medium
Feature: import.meta
Edition: ES2020
Concept: same object
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: same object.
*/

console.log(import.meta === import.meta);
/*
Expected Output:

true
*/
