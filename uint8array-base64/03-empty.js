/*
Program: 03 - empty
Difficulty: Easy
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: empty
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: empty.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    console.log(
        Uint8Array.fromBase64("").length,
        new Uint8Array().toBase64().length
    );
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0 0

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
