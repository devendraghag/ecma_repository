/*
Program: 10 - binary roundtrip
Difficulty: Real-world / Interview
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: binary roundtrip
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: binary roundtrip.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    const a = new Uint8Array([0, 127, 255]);
    console.log(Uint8Array.fromBase64(a.toBase64()).join(","));
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

0,127,255

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
