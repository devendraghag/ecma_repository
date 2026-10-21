# String raw

Edition: **ES2015**

## What is this feature?

Preserve raw template characters and contrast cooked values with raw substitutions.

## Basic syntax

```js
console.log(String.raw`line\nnext`);
```

## How it works

- **raw newline:** raw newline.
- **cooked newline:** cooked newline.
- **path:** path.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-raw-newline.js](01-raw-newline.js) | Easy | raw newline |
| 02 | [02-cooked-newline.js](02-cooked-newline.js) | Easy | cooked newline |
| 03 | [03-path.js](03-path.js) | Easy | path |
| 04 | [04-substitution.js](04-substitution.js) | Medium | substitution |
| 05 | [05-unicode-escape.js](05-unicode-escape.js) | Medium | unicode escape |
| 06 | [06-raw-object.js](06-raw-object.js) | Medium | raw object |
| 07 | [07-multiple-substitutions.js](07-multiple-substitutions.js) | Hard | multiple substitutions |
| 08 | [08-missing-substitution.js](08-missing-substitution.js) | Hard | missing substitution |
| 09 | [09-substitution-not-escaped.js](09-substitution-not-escaped.js) | Hard | substitution not escaped |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | regex source |

## Run a program

From the repository root:

```sh
node string-raw/01-raw-newline.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Preserve raw template characters and contrast cooked values with raw substitutions.

**What is the smallest example?** See Program 01, which demonstrates raw newline.

**Which edge case should I study?** Program 07 demonstrates multiple substitutions. multiple substitutions.

**How can it be used in a workflow?** Program 10 demonstrates regex source.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** substitution. Expected output: "Hi Asha".

**What does Program 05 demonstrate?** unicode escape. Expected output: "\\u0041".

**What does Program 06 demonstrate?** raw object. Expected output: "A7B".

**What does Program 08 demonstrate?** missing substitution. Expected output: "AB".

**What does Program 09 demonstrate?** substitution not escaped. Expected output: "2".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
