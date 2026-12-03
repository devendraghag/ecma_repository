/*
Program: 10 — safe API-style processing
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Optional Chaining ?. 
Concept: safe API-style processing
What you will learn:
How to use Optional Chaining ?.  for this use case.
*/

const response={data:{customer:{contact:{email:"a@b.com"}}}}; console.log(response?.data?.customer?.contact?.email ?? "NO_EMAIL");

/*
Expected Output:

a@b.com
*/
