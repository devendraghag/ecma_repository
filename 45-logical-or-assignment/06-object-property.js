/*
Program: 06 — default object property
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Logical OR Assignment ||=
Concept: default object property
What you will learn:
How to use Logical OR Assignment ||= for this use case.
*/

const cfg={}; cfg.host ||= "localhost"; console.log(cfg.host);

/*
Expected Output:

localhost
*/
