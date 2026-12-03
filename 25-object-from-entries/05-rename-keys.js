/*
Program: 05 — rename keys
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.fromEntries()
Concept: rename keys
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const obj=Object.fromEntries([["first_name","A"]].map(([k,v])=>[k.replace("_","-"),v])); console.log(obj["first-name"]);

/*
Expected Output:

A
*/
