/*
Program: 07 — concise methods
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Enhanced Object Literals
Concept: concise methods
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

const service={ find(){return 42;}, save(v){return v+1;} };
console.log(service.save(service.find()));

/*
Expected Output:

43
*/
