/*
Program: 04 — computed method name
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Method Shorthand
Concept: computed method name
What you will learn:
How to use Method Shorthand for this use case.
*/

const action="run"; const obj={[action](){return "done";}}; console.log(obj.run());

/*
Expected Output:

done
*/
