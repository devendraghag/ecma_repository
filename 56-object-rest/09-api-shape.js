/*
Program: 09 — separate metadata from data
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object Rest
Concept: separate metadata from data
What you will learn:
How to use Object Rest for this use case.
*/

const response={status:200,data:[1,2],requestId:"x"}; const {data,...meta}=response; console.log(data.length,meta.status);

/*
Expected Output:

2 200
*/
