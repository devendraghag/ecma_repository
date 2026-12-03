/*
Program: 02 — ignore earlier rejection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Easy
Feature: Promise.any()
Concept: ignore earlier rejection
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([Promise.reject("bad"),new Promise(r=>setTimeout(()=>r("good"),5))]).then(console.log);

/*
Expected Output:

good
*/
