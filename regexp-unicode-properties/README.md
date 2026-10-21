# RegExp Unicode Property Escapes

Edition: **ES2018**

## What is this feature?

Use Unicode categories and scripts instead of ASCII-only assumptions.

## Basic syntax

```js
const pattern = new RegExp("^\\p{Letter}+$", "u"); console.log(pattern.test("é"));
```

## How it works

- **letter:** letter.
- **number:** number.
- **nonletter:** nonletter.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-letter.js](01-letter.js) | Easy | letter |
| 02 | [02-number.js](02-number.js) | Easy | number |
| 03 | [03-nonletter.js](03-nonletter.js) | Easy | nonletter |
| 04 | [04-script.js](04-script.js) | Medium | script |
| 05 | [05-emoji.js](05-emoji.js) | Medium | emoji |
| 06 | [06-ascii.js](06-ascii.js) | Medium | ascii |
| 07 | [07-nonascii.js](07-nonascii.js) | Hard | nonascii |
| 08 | [08-mark.js](08-mark.js) | Hard | mark |
| 09 | [09-separator.js](09-separator.js) | Hard | separator |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | unicode username |

## Run a program

From the repository root:

```sh
node regexp-unicode-properties/01-letter.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use Unicode categories and scripts instead of ASCII-only assumptions.

**What is the smallest example?** See Program 01, which demonstrates letter.

**Which edge case should I study?** Program 07 demonstrates nonascii. nonascii.

**How can it be used in a workflow?** Program 10 demonstrates unicode username.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** script. Expected output: "true".

**What does Program 05 demonstrate?** emoji. Expected output: "true".

**What does Program 06 demonstrate?** ascii. Expected output: "true".

**What does Program 08 demonstrate?** mark. Expected output: "true".

**What does Program 09 demonstrate?** separator. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
