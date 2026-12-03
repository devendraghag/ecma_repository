/*
Program: 05 - zero length view
Difficulty: Medium
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: zero length view
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: zero length view.
*/

const buffer = new ArrayBuffer(4);
const view = new DataView(buffer, 4, 0);
console.log(view.byteLength, view.byteOffset);
/*
Expected Output:

0 4
*/
