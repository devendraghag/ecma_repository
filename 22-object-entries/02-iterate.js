/*
Program: 02 — iterate entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.entries()
Concept: iterate entries
What you will learn:
How to use Object.entries() for this specific use case.
*/

for(const [k,v] of Object.entries({a:1,b:2})) console.log(`${k}:${v}`);

/*
Expected Output:

a:1
b:2
*/
