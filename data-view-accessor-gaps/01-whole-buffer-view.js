/*
Program: 01 - whole buffer view
Difficulty: Easy
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: whole buffer view
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: whole buffer view.
*/

const buffer = new ArrayBuffer(8);
const view = new DataView(buffer);
console.log(view.byteLength, view.byteOffset);
/*
Expected Output:

8 0
*/
