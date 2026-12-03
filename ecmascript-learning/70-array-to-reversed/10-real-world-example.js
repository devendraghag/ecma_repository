/*
Program: 10 — display log history without mutation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.toReversed()
Concept: display log history without mutation
What you will learn:
How to use Array.toReversed() for this use case.
*/

const stored=["login","view","logout"]; const display=stored.toReversed(); console.log(stored.join(",")); console.log(display.join(","));

/*
Expected Output:

login,view,logout
logout,view,login
*/
