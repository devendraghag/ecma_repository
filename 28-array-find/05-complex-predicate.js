/*
Program: 05 — multiple conditions
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.find()
Concept: multiple conditions
What you will learn:
How to use Array.find() for this specific use case.
*/

const items=[{stock:0,active:true},{stock:2,active:true}]; console.log(items.find(x=>x.active&&x.stock>0).stock);

/*
Expected Output:

2
*/
