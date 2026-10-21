/*
Program: 07 - invalid
Difficulty: Hard
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: invalid
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: invalid.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    try {
        Uint8Array.fromBase64("!!!!");
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

SyntaxError

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
