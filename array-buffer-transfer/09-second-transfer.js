/*
Program: 09 - second transfer
Difficulty: Hard
Feature: ArrayBuffer Transfer
Edition: ES2024
Concept: second transfer
What you will learn:
Transfer storage, detach the source, and select fixed or resizable destinations. Focus: second transfer.
*/

if (typeof ArrayBuffer.prototype.transfer === "function") {
    const b = new ArrayBuffer(2);
    b.transfer();
    try {
        b.transfer();
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: ArrayBuffer Transfer is not supported by this runtime");
}
/*
Expected Output (when supported):

TypeError

Unsupported runtime output:
SKIP: ArrayBuffer Transfer is not supported by this runtime
*/
