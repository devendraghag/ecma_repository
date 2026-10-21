/*
Program: 07 - cache identity
Difficulty: Hard
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: cache identity
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: cache identity.
*/

const a = await import("./settings.json", { with: { type: "json" } }),
    b = await import("./settings.json", { with: { type: "json" } });
console.log(a.default === b.default);
/*
Expected Output:

true
*/
