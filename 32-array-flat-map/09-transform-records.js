/*
Program: 09 — one record to many rows
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.flatMap()
Concept: one record to many rows
What you will learn:
How to use Array.flatMap() for this use case.
*/

const products=[{id:1,colors:["red","blue"]}]; console.log(JSON.stringify(products.flatMap(p=>p.colors.map(c=>({id:p.id,color:c})))));

/*
Expected Output:

[{"id":1,"color":"red"},{"id":1,"color":"blue"}]
*/
