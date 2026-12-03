/*
Program: 06 - offset view
Difficulty: Medium
Feature: ArrayBuffer
Edition: ES2015
Concept: offset view
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: offset view.
*/

const b = new ArrayBuffer(4);
const a = new Uint8Array(b, 1, 2);
console.log(a.byteOffset, a.byteLength);
/*
Expected Output:

1 2
*/
