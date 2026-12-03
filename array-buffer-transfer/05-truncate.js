/*
Program: 05 - truncate
Difficulty: Medium
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: truncate
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: truncate.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(3);
    new Uint8Array(b).set([1, 2, 3]);
    console.log(new Uint8Array(b.transfer(1)).join(","));
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

1

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
