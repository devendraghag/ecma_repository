/*
Program: 02 - zero initialized
Difficulty: Easy
Feature: ArrayBuffer
Edition: ES2015
Concept: zero initialized
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: zero initialized.
*/

console.log([...new Uint8Array(new ArrayBuffer(3))].join(","));
/*
Expected Output:

0,0,0
*/
