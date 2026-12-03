/*
Program: 04 - empty
Difficulty: Medium
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: empty
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: empty.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    console.log(Uint8Array.fromHex("").length);
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
