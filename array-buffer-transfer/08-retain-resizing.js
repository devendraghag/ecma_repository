/*
Program: 08 - retain resizing
Difficulty: Hard
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: retain resizing
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: retain resizing.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2, { maxByteLength: 8 });
    const c = b.transfer();
    console.log(c.resizable, c.maxByteLength);
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

true 8

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
