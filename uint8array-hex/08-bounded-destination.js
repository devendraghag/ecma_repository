/*
Program: 08 - bounded destination
Difficulty: Hard
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: bounded destination
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: bounded destination.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    const a = new Uint8Array(1);
    const r = a.setFromHex("00ff");
    console.log(a[0], r.read, r.written);
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0 2 1

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
