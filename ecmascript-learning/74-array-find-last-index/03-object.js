/*
Program: 03 — last matching record index
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.findLastIndex()
Concept: last matching record index
What you will learn:
How to use Array.findLastIndex() for this use case.
*/

const rows=[{a:true},{a:false},{a:true}]; console.log(rows.findLastIndex(x=>x.a));

/*
Expected Output:

2
*/
