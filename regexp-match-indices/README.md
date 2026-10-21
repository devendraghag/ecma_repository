# RegExp Match Indices

Edition: **ES2022**

## What is this feature?

Read start/end offsets for complete matches and capture groups with d.

## Basic syntax

```js
console.log(JSON.stringify(/a/d.exec("cat").indices[0]));
```

## How it works

- **whole match:** whole match.
- **capture:** capture.
- **named group:** named group.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-whole-match.js](01-whole-match.js) | Easy | whole match |
| 02 | [02-capture.js](02-capture.js) | Easy | capture |
| 03 | [03-named-group.js](03-named-group.js) | Easy | named group |
| 04 | [04-flag-property.js](04-flag-property.js) | Medium | flag property |
| 05 | [05-without-flag.js](05-without-flag.js) | Medium | without flag |
| 06 | [06-missing-capture.js](06-missing-capture.js) | Medium | missing capture |
| 07 | [07-zero-length.js](07-zero-length.js) | Hard | zero length |
| 08 | [08-utf16-offsets.js](08-utf16-offsets.js) | Hard | UTF16 offsets |
| 09 | [09-all-offsets.js](09-all-offsets.js) | Hard | all offsets |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | extract record |

## Run a program

From the repository root:

```sh
node regexp-match-indices/01-whole-match.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Read start/end offsets for complete matches and capture groups with d.

**What is the smallest example?** See Program 01, which demonstrates whole match.

**Which edge case should I study?** Program 07 demonstrates zero length. zero length.

**How can it be used in a workflow?** Program 10 demonstrates extract record.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** flag property. Expected output: "true".

**What does Program 05 demonstrate?** without flag. Expected output: "undefined".

**What does Program 06 demonstrate?** missing capture. Expected output: "undefined".

**What does Program 08 demonstrate?** UTF16 offsets. Expected output: "[1,3]".

**What does Program 09 demonstrate?** all offsets. Expected output: "[[0,1],[2,3]]".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
