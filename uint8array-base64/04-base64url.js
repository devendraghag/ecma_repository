/*
Program: 04 - base64url
Difficulty: Medium
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: base64url
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: base64url.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    console.log(
        new Uint8Array([255]).toBase64({
            alphabet: "base64url",
            omitPadding: true
        })
    );
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

_w

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
