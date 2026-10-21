/*
Program: 05 - url decode
Difficulty: Medium
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: url decode
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: url decode.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    console.log(Uint8Array.fromBase64("_w", { alphabet: "base64url" })[0]);
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

255

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
