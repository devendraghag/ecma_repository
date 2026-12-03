/*
Program: 05 - wrap signed
Difficulty: Medium
Feature: BigInt Typed Arrays
Edition: ES2020
Concept: wrap signed
What you will learn:
Store signed and unsigned 64-bit integers and access them through DataView. Focus: wrap signed.
*/

console.log(new BigInt64Array([18446744073709551615n])[0].toString());
/*
Expected Output:

-1
*/
