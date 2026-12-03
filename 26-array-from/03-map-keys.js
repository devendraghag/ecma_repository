/*
Program: 03 — Map keys to array
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.from()
Concept: Map keys to array
What you will learn:
How to use Array.from() for this specific use case.
*/

const map=new Map([["a",1],["b",2]]); console.log(Array.from(map.keys()).join(","));

/*
Expected Output:

a,b
*/
