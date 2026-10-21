/*
Program: 04 - little endian
Difficulty: Medium
Feature: DataView
Edition: ES2015
Concept: little endian
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: little endian.
*/

const d = new DataView(new ArrayBuffer(2));
d.setUint16(0, 0x1234, true);
console.log([...new Uint8Array(d.buffer)].join(","));
/*
Expected Output:

52,18
*/
