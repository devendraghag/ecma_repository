/*
Program: 01 - side effect import
Difficulty: Easy
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: side effect import
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: side effect import.
*/

import "./support/side-effect.js";
console.log("entry");
/*
Expected Output:

module evaluated
entry
*/
