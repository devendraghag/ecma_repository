/*
Program: 04 - backing buffer identity
Difficulty: Medium
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: backing buffer identity
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: backing buffer identity.
*/

const buffer = new ArrayBuffer(4);
const view = new DataView(buffer, 1, 2);
console.log(view.buffer === buffer);
/*
Expected Output:

true
*/
