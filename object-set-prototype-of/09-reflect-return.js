/*
Program: 09 - Reflect return
Difficulty: Hard
Feature: Object setPrototypeOf
Edition: ES2015
Concept: Reflect return
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: Reflect return.
*/

const x = Object.preventExtensions({});
console.log(Reflect.setPrototypeOf(x, {}));
/*
Expected Output:

false
*/
