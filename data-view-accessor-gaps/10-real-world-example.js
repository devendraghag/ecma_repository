/*
Program: 10 - packet slice workflow
Difficulty: Real-world / Interview
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: packet slice workflow
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: packet slice workflow.
*/

const packet = new ArrayBuffer(16);
const header = new DataView(packet, 0, 4);
const payload = new DataView(packet, 4);
console.log(header.byteLength, payload.byteOffset, payload.byteLength);
/*
Expected Output:

4 4 12
*/
