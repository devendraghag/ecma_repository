/*
Program: 02 - offset view
Difficulty: Easy
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: offset view
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: offset view.
*/

const buffer = new ArrayBuffer(8);
const view = new DataView(buffer, 2, 4);
console.log(view.byteLength, view.byteOffset);
/*
Expected Output:

4 2
*/
