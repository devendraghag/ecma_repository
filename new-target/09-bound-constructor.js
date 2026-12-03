/*
Program: 09 - bound constructor
Difficulty: Hard
Feature: new.target
Edition: ES2015
Concept: bound constructor
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: bound constructor.
*/

function Item() {
    console.log(new.target === Item);
}
const Bound = Item.bind(null);
new Bound();
/*
Expected Output:

true
*/
