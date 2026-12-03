/*
Program: 05 — binding vs referenced value
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: const
Concept: binding vs referenced value
What you will learn:
How to use const for this specific use case.
*/

const settings = { theme: "light" };
settings.theme = "dark";
console.log(settings.theme);

/*
Expected Output:

dark
*/
