/*
Program: 08 - unaligned access
Difficulty: Hard
Feature: DataView
Edition: ES2015
Concept: unaligned access
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: unaligned access.
*/

const d = new DataView(new ArrayBuffer(3));
d.setUint16(1, 500);
console.log(d.getUint16(1));
/*
Expected Output:

500
*/
