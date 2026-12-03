/*
Program: 03 - uppercase input
Difficulty: Easy
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: uppercase input
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: uppercase input.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    console.log(Uint8Array.fromHex("FF")[0]);
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

255

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
