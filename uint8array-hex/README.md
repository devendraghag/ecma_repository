# Uint8Array Hex Conversion

Edition: **ES2026**

## What is this feature?

Convert bytes to hexadecimal text and decode into new or existing storage.

## Basic syntax

```js
console.log(Uint8Array.fromHex("00ff10").join(","));
```

## How it works

- **decode:** decode.
- **encode:** encode.
- **uppercase input:** uppercase input.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-decode.js](01-decode.js) | Easy | decode |
| 02 | [02-encode.js](02-encode.js) | Easy | encode |
| 03 | [03-uppercase-input.js](03-uppercase-input.js) | Easy | uppercase input |
| 04 | [04-empty.js](04-empty.js) | Medium | empty |
| 05 | [05-odd-length.js](05-odd-length.js) | Medium | odd length |
| 06 | [06-invalid-digit.js](06-invalid-digit.js) | Medium | invalid digit |
| 07 | [07-existing-destination.js](07-existing-destination.js) | Hard | existing destination |
| 08 | [08-bounded-destination.js](08-bounded-destination.js) | Hard | bounded destination |
| 09 | [09-leading-zero.js](09-leading-zero.js) | Hard | leading zero |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | packet roundtrip |

## Run a program

From the repository root:

```sh
node uint8array-hex/01-decode.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Convert bytes to hexadecimal text and decode into new or existing storage.

**What is the smallest example?** See Program 01, which demonstrates decode.

**Which edge case should I study?** Program 07 demonstrates existing destination. existing destination.

**How can it be used in a workflow?** Program 10 demonstrates packet roundtrip.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** empty. Expected output: "0".

**What does Program 05 demonstrate?** odd length. Expected output: "SyntaxError".

**What does Program 06 demonstrate?** invalid digit. Expected output: "SyntaxError".

**What does Program 08 demonstrate?** bounded destination. Expected output: "0 2 1".

**What does Program 09 demonstrate?** leading zero. Expected output: "0102".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
