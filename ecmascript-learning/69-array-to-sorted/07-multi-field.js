/*
Program: 07 — multi-field comparison
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Array.toSorted()
Concept: multi-field comparison
What you will learn:
How to use Array.toSorted() for this use case.
*/

const rows=[{a:1,b:2},{a:1,b:1}]; console.log(rows.toSorted((x,y)=>x.a-y.a||x.b-y.b).map(x=>x.b).join(","));

/*
Expected Output:

1,2
*/
