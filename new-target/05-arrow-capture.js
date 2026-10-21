/*
Program: 05 - arrow capture
Difficulty: Medium
Feature: new.target
Edition: ES2015
Concept: arrow capture
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: arrow capture.
*/

function Item() {
    const read = () => new.target;
    console.log(read() === Item);
}
new Item();
/*
Expected Output:

true
*/
