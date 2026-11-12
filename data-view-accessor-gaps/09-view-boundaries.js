/*
Program: 09 - view boundaries
Difficulty: Hard
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: view boundaries
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: view boundaries.
*/

const buffer = new ArrayBuffer(6);
const view = new DataView(buffer, 2, 3);
console.log(view.byteOffset + view.byteLength <= view.buffer.byteLength);
/*
Expected Output:

true
*/
