/*
Program: 02 - dynamic import
Difficulty: Easy
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: dynamic import
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: dynamic import.
*/

const m = await import("./settings.json", { with: { type: "json" } });
console.log(m.default.mode);
/*
Expected Output:

prod
*/
