/*
Program: 10 — configurable service function
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Enhanced Function Parameters
Concept: configurable service function
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function request({url,method="GET",headers={}}={},...tags){return `${method}:${url}:${Object.keys(headers).length}:${tags.length}`;} console.log(request({url:"/users",method:"POST"},"audit","api"));

/*
Expected Output:

POST:/users:0:2
*/
