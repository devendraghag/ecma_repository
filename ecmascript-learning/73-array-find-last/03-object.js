/*
Program: 03 — last matching object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.findLast()
Concept: last matching object
What you will learn:
How to use Array.findLast() for this use case.
*/

const rows=[{id:1,a:true},{id:2,a:false},{id:3,a:true}]; console.log(rows.findLast(x=>x.a).id);

/*
Expected Output:

3
*/
