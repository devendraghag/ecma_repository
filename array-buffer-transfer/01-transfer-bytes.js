/*
Program: 01 - transfer bytes
Difficulty: Easy
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: transfer bytes
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: transfer bytes.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2);
    new Uint8Array(b).set([1, 2]);
    const c = b.transfer();
    console.log(new Uint8Array(c).join(","));
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
