/*
Program: 03 - new length
Difficulty: Easy
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: new length
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: new length.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2);
    console.log(b.transfer(4).byteLength);
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

4

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
