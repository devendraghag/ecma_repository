/*
Program: 07 - floats
Difficulty: Hard
Feature: DataView
Edition: ES2015
Concept: floats
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: floats.
*/

const d = new DataView(new ArrayBuffer(12));
d.setFloat32(0, 1.5);
d.setFloat64(4, 2.5);
console.log(d.getFloat32(0), d.getFloat64(4));
/*
Expected Output:

1.5 2.5
*/
