/*
Program: 07 - class source
Difficulty: Hard
Feature: Function toString
Edition: ES2019
Concept: class source
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: class source.
*/

class Item {}
console.log(Item.toString().startsWith("class"));
/*
Expected Output:

true
*/
