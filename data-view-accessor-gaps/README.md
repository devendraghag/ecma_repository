# DataView Accessor Coverage

Edition: **ES2015**

## What is this feature?

Read DataView byte length and offset and relate them to the backing ArrayBuffer and view bounds.

## Basic syntax

```js
const buffer = new ArrayBuffer(8); const view = new DataView(buffer); console.log(view.byteLength, view.byteOffset);
```

## How it works

- **whole buffer view:** whole buffer view.
- **offset view:** offset view.
- **remaining length default:** remaining length default.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-whole-buffer-view.js](01-whole-buffer-view.js) | Easy | whole buffer view |
| 02 | [02-offset-view.js](02-offset-view.js) | Easy | offset view |
| 03 | [03-remaining-length-default.js](03-remaining-length-default.js) | Easy | remaining length default |
| 04 | [04-backing-buffer-identity.js](04-backing-buffer-identity.js) | Medium | backing buffer identity |
| 05 | [05-zero-length-view.js](05-zero-length-view.js) | Medium | zero length view |
| 06 | [06-invalid-range.js](06-invalid-range.js) | Medium | invalid range |
| 07 | [07-invalid-offset.js](07-invalid-offset.js) | Hard | invalid offset |
| 08 | [08-detached-view-transfer.js](08-detached-view-transfer.js) | Hard | detached view transfer |
| 09 | [09-view-boundaries.js](09-view-boundaries.js) | Hard | view boundaries |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | packet slice workflow |

## Run a program

From the repository root:

```sh
node data-view-accessor-gaps/01-whole-buffer-view.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
