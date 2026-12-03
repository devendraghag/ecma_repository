/*
Program: 08 — function as default source
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Default Parameters
Concept: function as default source
What you will learn:
How to use Default Parameters for this specific use case.
*/

const defaultRole = () => "USER";
function create(role = defaultRole()) { console.log(role); }
create();

/*
Expected Output:

USER
*/
