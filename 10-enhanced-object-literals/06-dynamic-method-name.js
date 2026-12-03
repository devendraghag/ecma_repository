/*
Program: 06 — computed method name
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Enhanced Object Literals
Concept: computed method name
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

const action="run";
const tool={ [action](){return "done";} };
console.log(tool.run());

/*
Expected Output:

done
*/
