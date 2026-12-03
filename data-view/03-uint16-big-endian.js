/*
Program: 03 - uint16 big endian
Difficulty: Easy
Feature: DataView
Edition: ES2015
Concept: uint16 big endian
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: uint16 big endian.
*/

const d = new DataView(new ArrayBuffer(2));
d.setUint16(0, 0x1234);
console.log([...new Uint8Array(d.buffer)].join(","));
/*
Expected Output:

18,52
*/
