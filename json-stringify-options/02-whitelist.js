/*
Program: 02 - whitelist
Difficulty: Easy
Feature: JSON stringify Options
Edition: ES5
Concept: whitelist
What you will learn:
Customize serialization and handle unsupported values and cycles. Focus: whitelist.
*/

console.log(JSON.stringify({ id: 1, name: "A", secret: "x" }, ["id", "name"]));
/*
Expected Output:

{"id":1,"name":"A"}
*/
