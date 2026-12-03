/*
Program: 10 — sanitize application object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object Rest
Concept: sanitize application object
What you will learn:
How to use Object Rest for this use case.
*/

const user={id:1,name:"A",password:"secret",token:"abc",role:"USER"}; const {password,token,...publicUser}=user; console.log(JSON.stringify(publicUser));

/*
Expected Output:

{"id":1,"name":"A","role":"USER"}
*/
