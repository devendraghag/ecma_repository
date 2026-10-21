# RegExp Unicode Sets

Edition: **ES2024**

## What is this feature?

Use the v flag for Unicode set intersection, subtraction, and string properties.

## Basic syntax

```js
console.log(new RegExp("^[\\p{ASCII}&&\\p{Letter}]+$","v").test("ABC"));
```

## How it works

- **intersection:** intersection.
- **intersection excludes:** intersection excludes.
- **subtraction:** subtraction.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-intersection.js](01-intersection.js) | Easy | intersection |
| 02 | [02-intersection-excludes.js](02-intersection-excludes.js) | Easy | intersection excludes |
| 03 | [03-subtraction.js](03-subtraction.js) | Easy | subtraction |
| 04 | [04-vowel-excluded.js](04-vowel-excluded.js) | Medium | vowel excluded |
| 05 | [05-string-disjunction.js](05-string-disjunction.js) | Medium | string disjunction |
| 06 | [06-string-miss.js](06-string-miss.js) | Medium | string miss |
| 07 | [07-emoji-sequence.js](07-emoji-sequence.js) | Hard | emoji sequence |
| 08 | [08-flag-property.js](08-flag-property.js) | Hard | flag property |
| 09 | [09-u-v-exclusive.js](09-u-v-exclusive.js) | Hard | u v exclusive |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | ASCII username |

## Run a program

From the repository root:

```sh
node regexp-unicode-sets/01-intersection.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use the v flag for Unicode set intersection, subtraction, and string properties.

**What is the smallest example?** See Program 01, which demonstrates intersection.

**Which edge case should I study?** Program 07 demonstrates emoji sequence. emoji sequence.

**How can it be used in a workflow?** Program 10 demonstrates ASCII username.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** vowel excluded. Expected output: "false".

**What does Program 05 demonstrate?** string disjunction. Expected output: "true".

**What does Program 06 demonstrate?** string miss. Expected output: "false".

**What does Program 08 demonstrate?** flag property. Expected output: "true".

**What does Program 09 demonstrate?** u v exclusive. Expected output: "SyntaxError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
