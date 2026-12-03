/*
Program: 04 - view predicate
Difficulty: Medium
Feature: ArrayBuffer
Edition: ES2015
Concept: view predicate
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: view predicate.
*/

console.log(
    ArrayBuffer.isView(new Uint8Array(2)),
    ArrayBuffer.isView(new ArrayBuffer(2))
);
/*
Expected Output:

true false
*/
