/*
Program: 10 — settings normalization
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Nullish Assignment ??=
Concept: settings normalization
What you will learn:
How to use Nullish Assignment ??= for this use case.
*/

const settings={pageSize:0,theme:null}; settings.pageSize ??= 20; settings.theme ??= "light"; console.log(`${settings.pageSize}:${settings.theme}`);

/*
Expected Output:

0:light
*/
