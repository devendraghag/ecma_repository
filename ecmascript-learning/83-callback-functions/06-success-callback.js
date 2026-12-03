/*
Program: 06 — success callback pattern
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Callback Functions
Concept: success callback pattern
What you will learn:
How to use Callback Functions for this use case.
*/

function load(ok){ok({id:1});} load(data=>console.log(data.id));

/*
Expected Output:

1
*/
