/*
Program: 03 - namespace
Difficulty: Easy
Feature: ECMAScript Modules
Edition: ES2015
Concept: namespace
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: namespace.
*/

import * as tools from "./support.js";
console.log(typeof tools.add, tools.default);
/*
Expected Output:

function course
*/
