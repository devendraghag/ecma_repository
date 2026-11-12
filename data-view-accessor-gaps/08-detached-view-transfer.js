/*
Program: 08 - detached view transfer
Difficulty: Hard
Feature: DataView Accessor Coverage
Edition: ES2015
Concept: detached view transfer
What you will learn:
Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds. Focus: detached view transfer.
*/

const buffer = new ArrayBuffer(4);
const view = new DataView(buffer);
if (typeof structuredClone === "function") {
    structuredClone(buffer, { transfer: [buffer] });
    try {
        console.log(view.byteLength);
    } catch (e) {
        console.log(e.name);
    }
} else console.log("SKIP: transfer unsupported");
/*
Expected Output:

TypeError
*/
