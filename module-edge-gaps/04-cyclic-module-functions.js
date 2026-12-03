/*
Program: 04 - cyclic module functions
Difficulty: Medium
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: cyclic module functions
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: cyclic module functions.
*/

import { first } from "./support/cycle-a.js";
console.log(first());
/*
Expected Output:

A
*/
