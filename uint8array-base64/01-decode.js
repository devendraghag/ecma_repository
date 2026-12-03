/*
Program: 01 - decode
Difficulty: Easy
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: decode
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: decode.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    console.log(Uint8Array.fromBase64("SGk=").join(","));
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

72,105

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
