/*
Program: 10 — sanitize and transform object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object.fromEntries()
Concept: sanitize and transform object
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const user={id:1,name:"A",password:"x"}; const safe=Object.fromEntries(Object.entries(user).filter(([k])=>k!=="password").map(([k,v])=>[k,typeof v==="string"?v.toUpperCase():v])); console.log(JSON.stringify(safe));

/*
Expected Output:

{"id":1,"name":"A"}
*/
