/*
Program: 09 - per module identity
Difficulty: Hard
Feature: import.meta
Edition: ES2020
Concept: per module identity
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: per module identity.
*/

import { metadata } from "./support.js";
console.log(metadata === import.meta);
/*
Expected Output:

false
*/
