/*
Program: 07 - fixed destination
Difficulty: Hard
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: fixed destination
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: fixed destination.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2, { maxByteLength: 8 });
    const c = b.transferToFixedLength();
    console.log(c.resizable, b.detached);
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

false true

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
