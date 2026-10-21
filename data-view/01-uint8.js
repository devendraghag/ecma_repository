/*
Program: 01 - uint8
Difficulty: Easy
Feature: DataView
Edition: ES2015
Concept: uint8
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: uint8.
*/

const d = new DataView(new ArrayBuffer(1));
d.setUint8(0, 255);
console.log(d.getUint8(0));
/*
Expected Output:

255
*/
