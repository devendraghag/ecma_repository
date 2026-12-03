/*
Program: 10 — request loading lifecycle
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Promise.finally()
Concept: request loading lifecycle
What you will learn:
How to use Promise.finally() for this use case.
*/

let loading=false; const request=()=>{loading=true; return Promise.resolve({status:200}).finally(()=>{loading=false;});}; request().then(r=>console.log(`${r.status}:${loading}`));

/*
Expected Output:

200:false
*/
