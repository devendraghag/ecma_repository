/*
Program: 02 - construction
Difficulty: Easy
Feature: new.target
Edition: ES2015
Concept: construction
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: construction.
*/

function Item() {
    console.log(new.target === Item);
}
new Item();
/*
Expected Output:

true
*/
