/*
Program: 10 — request classification
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: String.startsWith()
Concept: request classification
What you will learn:
How to use String.startsWith() for this use case.
*/

const request="/admin/settings"; console.log(request.startsWith("/admin")?"ADMIN_ROUTE":"PUBLIC_ROUTE");

/*
Expected Output:

ADMIN_ROUTE
*/
