/*
Program: 02 — transform interpolations
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Tagged Template Literals
Concept: transform interpolations
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function upper(strings,...values){return strings.reduce((out,s,i)=>out+s+(i<values.length?String(values[i]).toUpperCase():""),"");} console.log(upper`User ${"asha"}`);

/*
Expected Output:

User ASHA
*/
