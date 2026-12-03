/*
Program: 07 — count failures
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Promise.allSettled()
Concept: count failures
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([Promise.reject("a"),Promise.reject("b"),Promise.resolve(1)]).then(r=>console.log(r.filter(x=>x.status==="rejected").length));

/*
Expected Output:

2
*/
