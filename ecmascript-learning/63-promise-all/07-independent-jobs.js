/*
Program: 07 — run independent async jobs together
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Promise.all()
Concept: run independent async jobs together
What you will learn:
How to use Promise.all() for this use case.
*/

const job=n=>Promise.resolve(n*10); Promise.all([job(1),job(2),job(3)]).then(v=>console.log(v.join(",")));

/*
Expected Output:

10,20,30
*/
