/*
Program: 05 - nonglobal error
Difficulty: Medium
Feature: String replaceAll
Edition: ES2021
Concept: nonglobal error
What you will learn:
Replace every occurrence using strings, global regexes, or callbacks. Focus: nonglobal error.
*/

try {
    "aa".replaceAll(/a/, "x");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
