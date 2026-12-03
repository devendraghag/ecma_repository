/*
Program: 07 - relative URL
Difficulty: Hard
Feature: import.meta
Edition: ES2020
Concept: relative URL
What you will learn:
URL is a host API used to resolve a location from the standardized metadata object..
*/

const url = new URL("./support.js", import.meta.url);
console.log(url.pathname.endsWith("/support.js"));
/*
Expected Output:

true
*/
