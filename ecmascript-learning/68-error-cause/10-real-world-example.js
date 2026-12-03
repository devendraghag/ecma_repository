/*
Program: 10 — repository-service-application propagation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Error cause
Concept: repository-service-application propagation
What you will learn:
How to use Error cause for this use case.
*/

function repo(){throw new Error("DB unavailable");} function service(){try{return repo();}catch(e){throw new Error("Order service failed",{cause:e});}} try{service();}catch(e){console.log(`${e.message} <- ${e.cause.message}`);}

/*
Expected Output:

Order service failed <- DB unavailable
*/
