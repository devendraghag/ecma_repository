/*
Program: 10 - ownership handoff
Difficulty: Real-world / Interview
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: ownership handoff
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: ownership handoff.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2);
    new Uint8Array(b).set([7, 8]);
    const result = b.transferToFixedLength();
    console.log(b.detached, result.byteLength, new Uint8Array(result)[1]);
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

true 2 8

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
