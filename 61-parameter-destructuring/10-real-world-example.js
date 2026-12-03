/*
Program: 10 — service configuration function
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Parameter Destructuring
Concept: service configuration function
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function createService({host="localhost",port=8080,secure=false,retries=3}={}){return `${secure?"https":"http"}://${host}:${port}|${retries}`;} console.log(createService({host:"api.local",secure:true}));

/*
Expected Output:

https://api.local:8080|3
*/
