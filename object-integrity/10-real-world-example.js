/*
Program: 10 - config
Difficulty: Real-world / Interview
Feature: Object Integrity
Edition: ES5
Concept: config
What you will learn:
Compare extensibility, sealing, and shallow freezing. Focus: config.
*/

const x = Object.freeze({ host: "localhost", port: 8080 });
console.log(x.host + ":" + x.port);
/*
Expected Output:

localhost:8080
*/
