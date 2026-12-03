/*
Program: 06 — finally in a chain
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Promise.finally()
Concept: finally in a chain
What you will learn:
How to use Promise.finally() for this use case.
*/

Promise.resolve(2).then(v=>v*3).finally(()=>console.log("end")).then(v=>console.log(v));

/*
Expected Output:

end
6
*/
