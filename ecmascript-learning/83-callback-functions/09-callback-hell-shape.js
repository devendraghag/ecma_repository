/*
Program: 09 — deep nesting readability issue
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Callback Functions
Concept: deep nesting readability issue
What you will learn:
How to use Callback Functions for this use case.
*/

const step=(v,cb)=>cb(v+1); step(0,a=>step(a,b=>step(b,c=>console.log(c))));

/*
Expected Output:

3
*/
