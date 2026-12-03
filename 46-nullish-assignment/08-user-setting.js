/*
Program: 08 — preserve explicit false
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Nullish Assignment ??=
Concept: preserve explicit false
What you will learn:
How to use Nullish Assignment ??= for this use case.
*/

const settings={darkMode:false}; settings.darkMode ??= true; console.log(settings.darkMode);

/*
Expected Output:

false
*/
