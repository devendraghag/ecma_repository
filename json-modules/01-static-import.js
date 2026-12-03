/*
Program: 01 - static import
Difficulty: Easy
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: static import
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: static import.
*/

import settings from "./settings.json" with { type: "json" };
console.log(settings.mode);
/*
Expected Output:

prod
*/
