/*
Program: 10 - packet bytes
Difficulty: Real-world / Interview
Feature: ArrayBuffer
Edition: ES2015
Concept: packet bytes
What you will learn:
Separate raw binary storage from numeric views and inspect sharing and copies. Focus: packet bytes.
*/

const b = new ArrayBuffer(3);
new Uint8Array(b).set([1, 2, 255]);
console.log(new Uint8Array(b).join(","));
/*
Expected Output:

1,2,255
*/
