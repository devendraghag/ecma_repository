/*
Program: 05 - default binding
Difficulty: Medium
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: default binding
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: default binding.
*/

import settings from "./settings.json" with { type: "json" };
console.log(typeof settings);
/*
Expected Output:

object
*/
