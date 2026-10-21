/*
Program: 01 - ordinary call
Difficulty: Easy
Feature: new.target
Edition: ES2015
Concept: ordinary call
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: ordinary call.
*/

function Item() {
    return new.target;
}
console.log(Item());
/*
Expected Output:

undefined
*/
