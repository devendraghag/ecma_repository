/*
Program: 03 - require new
Difficulty: Easy
Feature: new.target
Edition: ES2015
Concept: require new
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: require new.
*/

function Item() {
    if (!new.target) throw new TypeError("Use new");
}
try {
    Item();
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

Use new
*/
