/*
Program: 03 — filter entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object.entries()
Concept: filter entries
What you will learn:
How to use Object.entries() for this specific use case.
*/

const entries=Object.entries({a:1,b:2,c:3}).filter(([,v])=>v>1); console.log(entries.length);

/*
Expected Output:

2
*/
