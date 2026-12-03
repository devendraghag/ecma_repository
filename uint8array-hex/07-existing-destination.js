/*
Program: 07 - existing destination
Difficulty: Hard
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: existing destination
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: existing destination.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    const a = new Uint8Array(2);
    const r = a.setFromHex("00ff");
    console.log(a.join(","), r.read, r.written);
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0,255 4 2

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
