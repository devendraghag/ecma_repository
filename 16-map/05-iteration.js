/*
Program: 05 — iterate entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Map
Concept: iterate entries
What you will learn:
How to use Map for this specific use case.
*/

const map=new Map([["a",1],["b",2]]); for(const [k,v] of map) console.log(`${k}:${v}`);

/*
Expected Output:

a:1
b:2
*/
