/*
Program: 01 — numeric ascending copy
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Array.toSorted()
Concept: numeric ascending copy
What you will learn:
How to use Array.toSorted() for this use case.
*/

const a=[3,1,2]; const b=a.toSorted((x,y)=>x-y); console.log(b.join(","));

/*
Expected Output:

1,2,3
*/
