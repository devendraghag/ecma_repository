/*
Program: 06 - int32 uint32
Difficulty: Medium
Feature: DataView
Edition: ES2015
Concept: int32 uint32
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: int32 uint32.
*/

const d = new DataView(new ArrayBuffer(4));
d.setInt32(0, -1);
console.log(d.getInt32(0), d.getUint32(0));
/*
Expected Output:

-1 4294967295
*/
