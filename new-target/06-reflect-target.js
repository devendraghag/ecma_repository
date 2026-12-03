/*
Program: 06 - Reflect target
Difficulty: Medium
Feature: new.target
Edition: ES2015
Concept: Reflect target
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: Reflect target.
*/

function A() {
    console.log(new.target.name);
}
function B() {}
Reflect.construct(A, [], B);
/*
Expected Output:

B
*/
