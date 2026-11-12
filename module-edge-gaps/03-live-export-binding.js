/*
Program: 03 - live export binding
Difficulty: Easy
Feature: ECMAScript Module Edge Cases
Edition: ES2015–ES2025
Concept: live export binding
What you will learn:
Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies. Focus: live export binding.
*/

import { value, increment } from "./support/live.js";
increment();
console.log(value);
/*
Expected Output:

2
*/
