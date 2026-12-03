/*
Program: 03 - shared views
Difficulty: Easy
Feature: ArrayBuffer
Edition: ES2015
Concept: shared views
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: shared views.
*/

const b = new ArrayBuffer(2);
const a = new Uint8Array(b);
const c = new Uint8Array(b);
a[0] = 7;
console.log(c[0]);
/*
Expected Output:

7
*/
