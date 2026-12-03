/*
Program: 03 — named callback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Callback Functions
Concept: named callback
What you will learn:
How to use Callback Functions for this use case.
*/

function greet(name,cb){cb(name);} function print(n){console.log(`Hi ${n}`);} greet("A",print);

/*
Expected Output:

Hi A
*/
