/*
Program: 10 - safe delete
Difficulty: Real-world / Interview
Feature: Array Index Searches
Edition: ES5
Concept: safe delete
What you will learn:
Search exact values forward and backward with strict equality. Focus: safe delete.
*/

const a = ["A", "B"];
const i = a.indexOf("X");
if (i !== -1) a.splice(i, 1);
console.log(a.join(","));
/*
Expected Output:

A,B
*/
