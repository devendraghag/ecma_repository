/*
Program: 10 — request with timeout
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Real-world / Interview
Feature: Promise.race()
Concept: request with timeout
What you will learn:
How to use Promise.race() for this use case.
*/

const request=()=>new Promise(r=>setTimeout(()=>r("response"),5)); const timeout=()=>new Promise((_,j)=>setTimeout(()=>j(new Error("TIMEOUT")),50)); Promise.race([request(),timeout()]).then(v=>console.log(`OK:${v}`)).catch(e=>console.log(e.message));

/*
Expected Output:

OK:response
*/
