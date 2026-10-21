/*
Program: 04 - nested data
Difficulty: Medium
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: nested data
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: nested data.
*/

import settings from "./settings.json" with { type: "json" };
console.log(settings.server.port);
/*
Expected Output:

8080
*/
