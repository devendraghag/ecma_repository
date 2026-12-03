/*
Program: 10 - dependency initialization
Difficulty: Real-world / Interview
Feature: ECMAScript Modules
Edition: ES2015
Concept: dependency initialization
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: dependency initialization.
*/

import { configuration } from "./configuration.js";
console.log("consumer:" + configuration.mode);
/*
Expected Output:

dependency:ready
consumer:prod
*/
