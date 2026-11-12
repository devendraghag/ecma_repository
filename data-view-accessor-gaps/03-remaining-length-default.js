/*
Program: 03 - remaining length default
Difficulty: Easy
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: remaining length default
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: remaining length default.
*/

const buffer = new ArrayBuffer(8);
const view = new DataView(buffer, 3);
console.log(view.byteLength, view.byteOffset);
/*
Expected Output:

5 3
*/
