/*
Program: 09 — command + variable arguments
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Rest Operator
Concept: command + variable arguments
What you will learn:
How to use Rest Operator for this specific use case.
*/

function command(action, ...args) { console.log(action, args.length); }
command("COPY","a.txt","b.txt");

/*
Expected Output:

COPY 2
*/
