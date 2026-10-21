/*
Program: 10 - ID batch
Difficulty: Real-world / Interview
Feature: BigInt Typed Arrays
Edition: ES2020
Concept: ID batch
What you will learn:
Store signed and unsigned 64-bit integers and access them through DataView. Focus: ID batch.
*/

const ids = new BigUint64Array([9007199254740993n, 9007199254740994n]);
console.log((ids[1] - ids[0]).toString());
/*
Expected Output:

1
*/
