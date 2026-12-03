/*
Program: 04 - wrap unsigned
Difficulty: Medium
Feature: BigInt Typed Arrays
Edition: ES2020
Concept: wrap unsigned
What you will learn:
Store signed and unsigned 64-bit integers and access them through DataView. Focus: wrap unsigned.
*/

console.log(new BigUint64Array([-1n])[0].toString());
/*
Expected Output:

18446744073709551615
*/
