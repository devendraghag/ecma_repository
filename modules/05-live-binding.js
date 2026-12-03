/*
Program: 05 - live binding
Difficulty: Medium
Feature: ECMAScript Modules
Edition: ES2015
Concept: live binding
What you will learn:
Use real imports, exports, live bindings, namespace objects, and dynamic loading. Focus: live binding.
*/

import { count, increment } from "./support.js";
console.log(count);
increment();
console.log(count);
/*
Expected Output:

0
1
*/
