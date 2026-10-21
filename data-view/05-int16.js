/*
Program: 05 - int16
Difficulty: Medium
Feature: DataView
Edition: ES2015
Concept: int16
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: int16.
*/

const d = new DataView(new ArrayBuffer(2));
d.setInt16(0, -7);
console.log(d.getInt16(0));
/*
Expected Output:

-7
*/
