/*
Program: 05 - slice copy
Difficulty: Medium
Feature: ArrayBuffer
Edition: ES2015
Concept: slice copy
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: slice copy.
*/

const b = new ArrayBuffer(2);
new Uint8Array(b)[0] = 7;
const c = b.slice(0, 1);
new Uint8Array(c)[0] = 9;
console.log(new Uint8Array(b)[0]);
/*
Expected Output:

7
*/
