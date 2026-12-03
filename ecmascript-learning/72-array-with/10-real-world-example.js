/*
Program: 10 — update one application state item
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.with()
Concept: update one application state item
What you will learn:
How to use Array.with() for this use case.
*/

const items=[{id:1,status:"NEW"},{id:2,status:"NEW"}]; const i=1; const next=items.with(i,{...items[i],status:"DONE"}); console.log(items[i].status,next[i].status);

/*
Expected Output:

NEW DONE
*/
