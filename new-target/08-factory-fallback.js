/*
Program: 08 - factory fallback
Difficulty: Hard
Feature: new.target
Edition: ES2015
Concept: factory fallback
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: factory fallback.
*/

function Item(name) {
    if (!new.target) return new Item(name);
    this.name = name;
}
console.log(Item("Asha").name);
/*
Expected Output:

Asha
*/
