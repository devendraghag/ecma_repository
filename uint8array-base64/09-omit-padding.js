/*
Program: 09 - omit padding
Difficulty: Hard
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: omit padding
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: omit padding.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    console.log(new Uint8Array([72]).toBase64({ omitPadding: true }));
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

SA

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
