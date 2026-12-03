/*
Program: 01 — collect arguments
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Rest Operator
Concept: collect arguments
What you will learn:
How to use Rest Operator for this specific use case.
*/

function show(...values) { console.log(values.join(",")); }
show(1,2,3);

/*
Expected Output:

1,2,3
*/
