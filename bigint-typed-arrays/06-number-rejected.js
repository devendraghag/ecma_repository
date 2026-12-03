/*
Program: 06 - number rejected
Difficulty: Medium
Feature: BigInt Typed Arrays
Edition: ES2020
Concept: number rejected
What you will learn:
Store signed and unsigned 64-bit integers and access them through DataView. Focus: number rejected.
*/

try {
    new BigInt64Array([1]);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
