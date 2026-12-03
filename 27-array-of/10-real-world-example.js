/*
Program: 10 — normalized single-or-many creator
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.of()
Concept: normalized single-or-many creator
What you will learn:
How to use Array.of() for this specific use case.
*/

function createBatch(...records){return Array.of(...records);} const batch=createBatch({id:1},{id:2}); console.log(batch.map(x=>x.id).join(","));

/*
Expected Output:

1,2
*/
