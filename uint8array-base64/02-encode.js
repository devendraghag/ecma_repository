/*
Program: 02 - encode
Difficulty: Easy
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: encode
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: encode.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    console.log(new Uint8Array([72, 105]).toBase64());
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

SGk=

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
