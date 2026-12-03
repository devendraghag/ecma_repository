/*
Program: 08 - DataView signed
Difficulty: Hard
Feature: BigInt Typed Arrays
Edition: ES2020
Concept: DataView signed
What you will learn:
Store signed and unsigned 64-bit integers and access them through DataView. Focus: DataView signed.
*/

const d = new DataView(new ArrayBuffer(8));
d.setBigInt64(0, -9n);
console.log(d.getBigInt64(0).toString());
/*
Expected Output:

-9
*/
