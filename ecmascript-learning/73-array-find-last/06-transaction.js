/*
Program: 06 — latest positive transaction
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.findLast()
Concept: latest positive transaction
What you will learn:
How to use Array.findLast() for this use case.
*/

const tx=[{id:1,a:-5},{id:2,a:10},{id:3,a:20}]; console.log(tx.findLast(x=>x.a>0).id);

/*
Expected Output:

3
*/
