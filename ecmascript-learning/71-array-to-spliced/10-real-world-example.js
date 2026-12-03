/*
Program: 10 — immutable shopping cart update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.toSpliced()
Concept: immutable shopping cart update
What you will learn:
How to use Array.toSpliced() for this use case.
*/

const cart=["A","B","C"]; const next=cart.toSpliced(1,1,"B2"); console.log(cart.join(",")); console.log(next.join(","));

/*
Expected Output:

A,B,C
A,B2,C
*/
