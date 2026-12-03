/*
Program: 08 — configuration object shorthand
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Enhanced Object Literals
Concept: configuration object shorthand
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

const host="localhost",port=8080;
const config={host,port, secure:false};
console.log(`${config.host}:${config.port}`);

/*
Expected Output:

localhost:8080
*/
