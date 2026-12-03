/*
Program: 07 — custom message formatting
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Tagged Template Literals
Concept: custom message formatting
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function label(strings,...values){return strings.reduce((o,s,i)=>o+s+(i<values.length?`[${values[i]}]`:""),"");} console.log(label`User ${"A"} active`);

/*
Expected Output:

User [A] active
*/
