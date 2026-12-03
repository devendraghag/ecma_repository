/*
Program: 08 - existing destination
Difficulty: Hard
Feature: Uint8Array Base64 Conversion
Edition: ES2026
Concept: existing destination
What you will learn:
Decode and encode Base64 bytes and write decoded data into existing buffers. Focus: existing destination.
*/

if (
    typeof Uint8Array.fromBase64 === "function" &&
    typeof Uint8Array.prototype.setFromBase64 === "function"
) {
    const a = new Uint8Array(2);
    const r = a.setFromBase64("SGk=");
    console.log(a.join(","), r.read, r.written);
} else {
    console.log(
        "SKIP: Uint8Array Base64 Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

72,105 4 2

Unsupported runtime output:
SKIP: Uint8Array Base64 Conversion is not supported by this runtime
*/
