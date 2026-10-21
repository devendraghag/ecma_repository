# RegExp dotAll

Edition: **ES2018**

## What is this feature?

Allow dot to match line terminators with the s flag.

## Basic syntax

```js
const pattern = new RegExp("a.b", "s"); console.log(pattern.test("a\nb"));
```

## How it works

- **newline:** newline.
- **without flag:** without flag.
- **carriage return:** carriage return.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-newline.js](01-newline.js) | Easy | newline |
| 02 | [02-without-flag.js](02-without-flag.js) | Easy | without flag |
| 03 | [03-carriage-return.js](03-carriage-return.js) | Easy | carriage return |
| 04 | [04-line-separator.js](04-line-separator.js) | Medium | line separator |
| 05 | [05-paragraph-separator.js](05-paragraph-separator.js) | Medium | paragraph separator |
| 06 | [06-ordinary-character.js](06-ordinary-character.js) | Medium | ordinary character |
| 07 | [07-missing-character.js](07-missing-character.js) | Hard | missing character |
| 08 | [08-multiple-lines.js](08-multiple-lines.js) | Hard | multiple lines |
| 09 | [09-unicode-combined.js](09-unicode-combined.js) | Hard | unicode combined |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | multiline record |

## Run a program

From the repository root:

```sh
node regexp-dot-all/01-newline.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Allow dot to match line terminators with the s flag.

**What is the smallest example?** See Program 01, which demonstrates newline.

**Which edge case should I study?** Program 07 demonstrates missing character. missing character.

**How can it be used in a workflow?** Program 10 demonstrates multiline record.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** line separator. Expected output: "true".

**What does Program 05 demonstrate?** paragraph separator. Expected output: "true".

**What does Program 06 demonstrate?** ordinary character. Expected output: "true".

**What does Program 08 demonstrate?** multiple lines. Expected output: "true".

**What does Program 09 demonstrate?** unicode combined. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
