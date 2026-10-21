/*
Program: 07 - namespace reexport
Difficulty: Hard
Feature: ECMAScript Modules
Edition: ES2015
Concept: namespace reexport
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: namespace reexport.
*/

import { tools } from "./reexports.js";
console.log(tools.add(1, 2));
/*
Expected Output:

3
*/
