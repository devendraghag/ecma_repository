/*
Program: 06 - invalid digit
Difficulty: Medium
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: invalid digit
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: invalid digit.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    try {
        Uint8Array.fromHex("zz");
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

SyntaxError

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
