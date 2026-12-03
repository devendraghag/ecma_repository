/*
Program: 09 — copy iterable records
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.from()
Concept: copy iterable records
What you will learn:
How to use Array.from() for this specific use case.
*/

const set=new Set([{id:1},{id:2}]); const arr=Array.from(set); console.log(arr[1].id);

/*
Expected Output:

2
*/
