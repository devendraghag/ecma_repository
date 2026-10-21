# DataView

Edition: **ES2015**

## What is this feature?

Read and write mixed-width binary fields with explicit byte order.

## Basic syntax

```js
const d = new DataView(new ArrayBuffer(1)); d.setUint8(0, 255); console.log(d.getUint8(0));
```

## How it works

- **uint8:** uint8.
- **int8:** int8.
- **uint16 big endian:** uint16 big endian.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-uint8.js](01-uint8.js) | Easy | uint8 |
| 02 | [02-int8.js](02-int8.js) | Easy | int8 |
| 03 | [03-uint16-big-endian.js](03-uint16-big-endian.js) | Easy | uint16 big endian |
| 04 | [04-little-endian.js](04-little-endian.js) | Medium | little endian |
| 05 | [05-int16.js](05-int16.js) | Medium | int16 |
| 06 | [06-int32-uint32.js](06-int32-uint32.js) | Medium | int32 uint32 |
| 07 | [07-floats.js](07-floats.js) | Hard | floats |
| 08 | [08-unaligned-access.js](08-unaligned-access.js) | Hard | unaligned access |
| 09 | [09-bounds.js](09-bounds.js) | Hard | bounds |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | packet |

## Run a program

From the repository root:

```sh
node data-view/01-uint8.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Read and write mixed-width binary fields with explicit byte order.

**What is the smallest example?** See Program 01, which demonstrates uint8.

**Which edge case should I study?** Program 07 demonstrates floats. floats.

**How can it be used in a workflow?** Program 10 demonstrates packet.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** little endian. Expected output: "52,18".

**What does Program 05 demonstrate?** int16. Expected output: "-7".

**What does Program 06 demonstrate?** int32 uint32. Expected output: "-1 4294967295".

**What does Program 08 demonstrate?** unaligned access. Expected output: "500".

**What does Program 09 demonstrate?** bounds. Expected output: "RangeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
