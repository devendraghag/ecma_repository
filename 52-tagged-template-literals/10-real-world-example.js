/*
Program: 10 — custom report formatter
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Tagged Template Literals
Concept: custom report formatter
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function report(strings,...values){return strings.reduce((o,s,i)=>o+s+(i<values.length?String(values[i]).padStart(8):""),"");} const total=250; console.log(report`TOTAL:${total}`);

/*
Expected Output:

TOTAL:     250
*/
