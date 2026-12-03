/*
Program: 05 — queue head and tail
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array Rest
Concept: queue head and tail
What you will learn:
How to use Array Rest for this use case.
*/

const queue=["A","B","C"]; const [current,...waiting]=queue; console.log(current,waiting.join(","));

/*
Expected Output:

A B,C
*/
