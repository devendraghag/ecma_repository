/*
Program: 01 — basic tag function
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Tagged Template Literals
Concept: basic tag function
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function tag(strings,...values){return strings[0]+values[0]+strings[1];} const name="A"; console.log(tag`Hello ${name}!`);

/*
Expected Output:

Hello A!
*/
