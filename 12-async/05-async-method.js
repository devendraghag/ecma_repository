/*
Program: 05 — async object method
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: async
Concept: async object method
What you will learn:
How to use async for this specific use case.
*/

const service={async load(){return "loaded";}};
service.load().then(console.log);

/*
Expected Output:

loaded
*/
