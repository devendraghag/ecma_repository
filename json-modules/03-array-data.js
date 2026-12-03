/*
Program: 03 - array data
Difficulty: Easy
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: array data
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: array data.
*/

import rows from "./rows.json" with { type: "json" };
console.log(rows.length);
/*
Expected Output:

2
*/
