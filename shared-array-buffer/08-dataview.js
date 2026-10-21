/*
Program: 08 - DataView
Difficulty: Hard
Feature: SharedArrayBuffer
Edition: ES2017
Concept: DataView
What you will learn:
Share backing storage between views; cross-agent communication additionally requires host workers. Focus: DataView.
*/

if (typeof SharedArrayBuffer === "function") {
    const d = new DataView(new SharedArrayBuffer(2));
    d.setUint16(0, 500);
    console.log(d.getUint16(0));
} else {
    console.log("SKIP: SharedArrayBuffer is not supported by this runtime");
}
/*
Expected Output (when supported):

500

Unsupported runtime output:
SKIP: SharedArrayBuffer is not supported by this runtime
*/
