/*
Program: 08 — race is not first-success
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Hard
Feature: Promise.race()
Concept: race is not first-success
What you will learn:
How to use Promise.race() for this use case.
*/

const bad=Promise.reject(new Error("bad")); const good=new Promise(r=>setTimeout(()=>r("good"),5)); Promise.race([bad,good]).catch(e=>console.log(e.message));

/*
Expected Output:

bad
*/
