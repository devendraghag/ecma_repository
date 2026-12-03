/*
Program: 09 — simple validation wrapper
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Tagged Template Literals
Concept: simple validation wrapper
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function safe(strings,...values){if(values.some(v=>v==null)) return "INVALID"; return strings.reduce((o,s,i)=>o+s+(i<values.length?values[i]:""),"");} console.log(safe`ID:${5}`);

/*
Expected Output:

ID:5
*/
