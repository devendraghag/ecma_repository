/*
Program: 10 - packet
Difficulty: Real-world / Interview
Feature: DataView
Edition: ES2015
Concept: packet
What you will learn:
Read and write mixed-width binary fields with explicit byte order. Focus: packet.
*/

const d = new DataView(new ArrayBuffer(5));
d.setUint8(0, 1);
d.setUint32(1, 250, true);
console.log(d.getUint8(0), d.getUint32(1, true));
/*
Expected Output:

1 250
*/
