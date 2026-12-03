/*
Program: 08 - custom field
Difficulty: Hard
Feature: import.meta
Edition: ES2020
Concept: custom field
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: custom field.
*/

import.meta.course = "learning";
console.log(import.meta.course);
/*
Expected Output:

learning
*/
