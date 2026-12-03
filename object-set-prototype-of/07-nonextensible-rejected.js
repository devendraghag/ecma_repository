/*
Program: 07 - nonextensible rejected
Difficulty: Hard
Feature: Object setPrototypeOf
Edition: ES2015
Concept: nonextensible rejected
What you will learn:
Change an object prototype and observe lookup, identity, and restrictions. Focus: nonextensible rejected.
*/

const x = Object.preventExtensions({});
try {
    Object.setPrototypeOf(x, {});
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
