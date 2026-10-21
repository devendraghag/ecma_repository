/*
Program: 06 - old view
Difficulty: Medium
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: old view
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: old view.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2);
    const a = new Uint8Array(b);
    b.transfer();
    console.log(a.length);
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
