/*
Program: 02 - encode
Difficulty: Easy
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: encode
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: encode.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    console.log(new Uint8Array([0, 255, 16]).toHex());
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

00ff10

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
