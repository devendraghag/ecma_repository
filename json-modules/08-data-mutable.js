/*
Program: 08 - data mutable
Difficulty: Hard
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: data mutable
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: data mutable.
*/

import settings from "./settings.json" with { type: "json" };
settings.mode = "test";
console.log(settings.mode);
/*
Expected Output:

test
*/
