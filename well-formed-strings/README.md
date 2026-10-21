# Well Formed Unicode Strings

Edition: **ES2024**

## What is this feature?

Detect lone surrogates and replace them with the Unicode replacement character.

## Basic syntax

```js
console.log("hello".isWellFormed());
```

## How it works

- **ASCII:** ASCII.
- **valid emoji:** valid emoji.
- **lone high:** lone high.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-ascii.js](01-ascii.js) | Easy | ASCII |
| 02 | [02-valid-emoji.js](02-valid-emoji.js) | Easy | valid emoji |
| 03 | [03-lone-high.js](03-lone-high.js) | Easy | lone high |
| 04 | [04-lone-low.js](04-lone-low.js) | Medium | lone low |
| 05 | [05-repair-high.js](05-repair-high.js) | Medium | repair high |
| 06 | [06-repair-middle.js](06-repair-middle.js) | Medium | repair middle |
| 07 | [07-unchanged-valid.js](07-unchanged-valid.js) | Hard | unchanged valid |
| 08 | [08-empty.js](08-empty.js) | Hard | empty |
| 09 | [09-original-unchanged.js](09-original-unchanged.js) | Hard | original unchanged |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | URI input |

## Run a program

From the repository root:

```sh
node well-formed-strings/01-ascii.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Detect lone surrogates and replace them with the Unicode replacement character.

**What is the smallest example?** See Program 01, which demonstrates ASCII.

**Which edge case should I study?** Program 07 demonstrates unchanged valid. unchanged valid.

**How can it be used in a workflow?** Program 10 demonstrates URI input.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** lone low. Expected output: "false".

**What does Program 05 demonstrate?** repair high. Expected output: "�".

**What does Program 06 demonstrate?** repair middle. Expected output: "A�B".

**What does Program 08 demonstrate?** empty. Expected output: "true 0".

**What does Program 09 demonstrate?** original unchanged. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
