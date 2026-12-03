/*
Program: 10 - packet roundtrip
Difficulty: Real-world / Interview
Feature: Uint8Array Hex Conversion
Edition: ES2026
Concept: packet roundtrip
What you will learn:
Convert bytes to hexadecimal text and decode into new or existing storage. Focus: packet roundtrip.
*/

if (
    typeof Uint8Array.fromHex === "function" &&
    typeof Uint8Array.prototype.setFromHex === "function"
) {
    const a = new Uint8Array([18, 52, 255]);
    console.log(Uint8Array.fromHex(a.toHex()).join(","));
} else {
    console.log(
        "SKIP: Uint8Array Hex Conversion is not supported by this runtime"
    );
}
/*
Expected Output (when supported):

18,52,255

Unsupported runtime output:
SKIP: Uint8Array Hex Conversion is not supported by this runtime
*/
