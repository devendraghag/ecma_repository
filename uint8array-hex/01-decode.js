/*
Program: 01 - decode
Difficulty: Easy
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: decode
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: decode.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    console.log(Uint8Array.fromHex("00ff10").join(","));
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0,255,16

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
