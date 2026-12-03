/*
Program: 02 - source detached
Difficulty: Easy
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: source detached
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: source detached.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2);
    b.transfer();
    console.log(b.detached, b.byteLength);
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

true 0

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
