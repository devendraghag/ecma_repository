/*
Program: 06 — compound predicate
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.findIndex()
Concept: compound predicate
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const items=[{active:false,score:9},{active:true,score:10}]; console.log(items.findIndex(x=>x.active&&x.score>=10));

/*
Expected Output:

1
*/
