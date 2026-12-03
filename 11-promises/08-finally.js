/*
Program: 08 — cleanup with finally
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promises
Concept: cleanup with finally
What you will learn:
How to use Promises for this specific use case.
*/

Promise.resolve("data").finally(()=>console.log("cleanup")).then(v=>console.log(v));

/*
Expected Output:

cleanup
data
*/
