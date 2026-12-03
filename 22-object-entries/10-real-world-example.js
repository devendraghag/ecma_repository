/*
Program: 10 — filter sensitive field
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object.entries()
Concept: filter sensitive field
What you will learn:
How to use Object.entries() for this specific use case.
*/

const user={id:1,name:"A",password:"secret"}; const safe=Object.fromEntries(Object.entries(user).filter(([k])=>k!=="password")); console.log(JSON.stringify(safe));

/*
Expected Output:

{"id":1,"name":"A"}
*/
