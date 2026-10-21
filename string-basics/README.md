# String Basics

Edition: **ES1+**

## What is this feature?

Search, extract, transform, compare, and format immutable strings.

## Basic syntax

```js
console.log("Java".charAt(1));
```

## How it works

- **char:** char.
- **code unit:** code unit.
- **substring:** substring.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-char.js](01-char.js) | Easy | char |
| 02 | [02-code-unit.js](02-code-unit.js) | Easy | code unit |
| 03 | [03-substring.js](03-substring.js) | Easy | substring |
| 04 | [04-slice.js](04-slice.js) | Medium | slice |
| 05 | [05-indexes.js](05-indexes.js) | Medium | indexes |
| 06 | [06-missing.js](06-missing.js) | Medium | missing |
| 07 | [07-case.js](07-case.js) | Hard | case |
| 08 | [08-split-concat.js](08-split-concat.js) | Hard | split concat |
| 09 | [09-immutability.js](09-immutability.js) | Hard | immutability |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | locale numeric format |

## Run a program

From the repository root:

```sh
node string-basics/01-char.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Search, extract, transform, compare, and format immutable strings.

**What is the smallest example?** See Program 01, which demonstrates char.

**Which edge case should I study?** Program 07 demonstrates case. case.

**How can it be used in a workflow?** Program 10 demonstrates locale numeric format.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** slice. Expected output: "Script".

**What does Program 05 demonstrate?** indexes. Expected output: "1 5".

**What does Program 06 demonstrate?** missing. Expected output: "-1".

**What does Program 08 demonstrate?** split concat. Expected output: "a|b Hi Asha".

**What does Program 09 demonstrate?** immutability. Expected output: "hello Hello".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
