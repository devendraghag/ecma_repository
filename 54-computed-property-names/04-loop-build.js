/*
Program: 04 — build dynamic keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Computed Property Names
Concept: build dynamic keys
What you will learn:
How to use Computed Property Names for this use case.
*/

const fields=["a","b"]; const obj={}; fields.forEach((f,i)=>obj[f]=i+1); console.log(JSON.stringify(obj));

/*
Expected Output:

{"a":1,"b":2}
*/
