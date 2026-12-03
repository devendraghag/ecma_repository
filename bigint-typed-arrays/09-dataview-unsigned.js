/*
Program: 09 - DataView unsigned
Difficulty: Hard
Feature: BigInt Typed Arrays
Edition: ES2020
Concept: DataView unsigned
What you will learn:
Store signed and unsigned 64-bit integers and access them through DataView. Focus: DataView unsigned.
*/

const d = new DataView(new ArrayBuffer(8));
d.setBigUint64(0, 9007199254740993n, true);
console.log(d.getBigUint64(0, true).toString());
/*
Expected Output:

9007199254740993
*/
