# Unicode Strings

Edition: **ES2015**

## What is this feature?

Distinguish UTF-16 code units, code points, normalization, and Unicode escapes.

## Basic syntax

```js
console.log("😀".codePointAt(0));
```

## How it works

- **code point:** code point.
- **from code point:** from code point.
- **length vs iteration:** length vs iteration.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-code-point.js](01-code-point.js) | Easy | code point |
| 02 | [02-from-code-point.js](02-from-code-point.js) | Easy | from code point |
| 03 | [03-length-vs-iteration.js](03-length-vs-iteration.js) | Easy | length vs iteration |
| 04 | [04-escape.js](04-escape.js) | Medium | escape |
| 05 | [05-normalization.js](05-normalization.js) | Medium | normalization |
| 06 | [06-decomposition.js](06-decomposition.js) | Medium | decomposition |
| 07 | [07-compatibility.js](07-compatibility.js) | Hard | compatibility |
| 08 | [08-invalid-form.js](08-invalid-form.js) | Hard | invalid form |
| 09 | [09-code-unit-contrast.js](09-code-unit-contrast.js) | Hard | code unit contrast |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | normalized username |

## Run a program

From the repository root:

```sh
node unicode-strings/01-code-point.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Distinguish UTF-16 code units, code points, normalization, and Unicode escapes.

**What is the smallest example?** See Program 01, which demonstrates code point.

**Which edge case should I study?** Program 07 demonstrates compatibility. compatibility.

**How can it be used in a workflow?** Program 10 demonstrates normalized username.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** escape. Expected output: "😀".

**What does Program 05 demonstrate?** normalization. Expected output: "true".

**What does Program 06 demonstrate?** decomposition. Expected output: "2".

**What does Program 08 demonstrate?** invalid form. Expected output: "RangeError".

**What does Program 09 demonstrate?** code unit contrast. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
