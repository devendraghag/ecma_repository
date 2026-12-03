/*
Program: 05 — update last matching item
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.findLastIndex()
Concept: update last matching item
What you will learn:
How to use Array.findLastIndex() for this use case.
*/

const rows=[{s:"NEW"},{s:"DONE"},{s:"NEW"}]; const i=rows.findLastIndex(x=>x.s==="NEW"); rows[i]={...rows[i],s:"DONE"}; console.log(i,rows[i].s);

/*
Expected Output:

2 DONE
*/
