/*
Program: 06 - namespace shape
Difficulty: Medium
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: namespace shape
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: namespace shape.
*/

const m = await import("./settings.json", { with: { type: "json" } });
console.log(Object.keys(m).join(","));
/*
Expected Output:

default
*/
