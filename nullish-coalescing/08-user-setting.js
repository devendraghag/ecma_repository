/*
Program: 08 — user setting fallback
Difficulty: Hard
Feature: Nullish Coalescing ??
Concept: user setting fallback
What you will learn:
How to use Nullish Coalescing ?? for this use case.
*/

const settings = { darkMode: false };
console.log(settings.darkMode ?? true);

/*
Expected Output:

false
*/
