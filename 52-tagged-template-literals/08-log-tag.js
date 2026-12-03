/*
Program: 08 — structured log tag
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Tagged Template Literals
Concept: structured log tag
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function log(strings,...values){return strings.reduce((o,s,i)=>o+s+(i<values.length?JSON.stringify(values[i]):""),"");} console.log(log`payload=${{id:1}}`);

/*
Expected Output:

payload={"id":1}
*/
