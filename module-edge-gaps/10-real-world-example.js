/*
Program: 10 - static import reuse
Difficulty: Real-world / Interview
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: static import reuse
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: static import reuse.
*/

import { answer } from "./support/barrel.js";
console.log(answer + 1);
/*
Expected Output:

43
*/
