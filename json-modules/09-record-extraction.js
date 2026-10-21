/*
Program: 09 - record extraction
Difficulty: Hard
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: record extraction
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: record extraction.
*/

import rows from "./rows.json" with { type: "json" };
console.log(rows.map((x) => x.id).join(","));
/*
Expected Output:

1,2
*/
