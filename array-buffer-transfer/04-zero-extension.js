/*
Program: 04 - zero extension
Difficulty: Medium
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: zero extension
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: zero extension.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(1);
    new Uint8Array(b)[0] = 7;
    console.log(new Uint8Array(b.transfer(3)).join(","));
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

7,0,0

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
