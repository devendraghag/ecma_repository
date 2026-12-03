/*
Program: 04 - alias
Difficulty: Medium
Feature: ECMAScript Modules
Edition: ES2015
Concept: alias
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: alias.
*/

import { add as sum } from "./support.js";
console.log(sum(4, 5));
/*
Expected Output:

9
*/
