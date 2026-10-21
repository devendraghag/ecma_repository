/*
Program: 09 - leading zero
Difficulty: Hard
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: leading zero
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: leading zero.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    console.log(new Uint8Array([1, 2]).toHex());
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0102

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
