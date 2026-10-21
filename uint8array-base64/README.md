# Uint8Array Base64 Conversion

Edition: **ES2026**

## What is this feature?

Decode and encode Base64 bytes and write decoded data into existing buffers.

## Basic syntax

```js
console.log(Uint8Array.fromBase64("SGk=").join(","));
```

## How it works

- **decode:** decode.
- **encode:** encode.
- **empty:** empty.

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
| 03 | [03-empty.js](03-empty.js) | Easy | empty |
| 04 | [04-base64url.js](04-base64url.js) | Medium | base64url |
| 05 | [05-url-decode.js](05-url-decode.js) | Medium | url decode |
| 06 | [06-whitespace.js](06-whitespace.js) | Medium | whitespace |
| 07 | [07-invalid.js](07-invalid.js) | Hard | invalid |
| 08 | [08-existing-destination.js](08-existing-destination.js) | Hard | existing destination |
| 09 | [09-omit-padding.js](09-omit-padding.js) | Hard | omit padding |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | binary roundtrip |

## Run a program

From the repository root:

```sh
node uint8array-base64/01-decode.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Decode and encode Base64 bytes and write decoded data into existing buffers.

**What is the smallest example?** See Program 01, which demonstrates decode.

**Which edge case should I study?** Program 07 demonstrates invalid. invalid.

**How can it be used in a workflow?** Program 10 demonstrates binary roundtrip.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** base64url. Expected output: "_w".

**What does Program 05 demonstrate?** url decode. Expected output: "255".

**What does Program 06 demonstrate?** whitespace. Expected output: "72,105".

**What does Program 08 demonstrate?** existing destination. Expected output: "72,105 4 2".

**What does Program 09 demonstrate?** omit padding. Expected output: "SA".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
