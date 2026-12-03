/*
Program: 06 — command and arguments
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array Rest
Concept: command and arguments
What you will learn:
How to use Array Rest for this use case.
*/

const [command,...args]=["copy","a.txt","b.txt"]; console.log(command,args.length);

/*
Expected Output:

copy 2
*/
