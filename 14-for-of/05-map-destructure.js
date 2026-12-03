/*
Program: 05 — destructure Map entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: for...of
Concept: destructure Map entries
What you will learn:
How to use for...of for this specific use case.
*/

for (const [k,v] of new Map([["x",10],["y",20]])) console.log(`${k}=${v}`);

/*
Expected Output:

x=10
y=20
*/
