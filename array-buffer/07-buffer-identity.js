/*
Program: 07 - buffer identity
Difficulty: Hard
Feature: ArrayBuffer
Edition: ES2015
Concept: buffer identity
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: buffer identity.
*/

const b = new ArrayBuffer(4);
console.log(new Uint8Array(b).buffer === b);
/*
Expected Output:

true
*/
