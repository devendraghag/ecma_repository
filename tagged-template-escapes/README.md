# Tagged Template Escape Semantics

Edition: **ES2018**

## What is this feature?

Observe undefined cooked values for invalid escapes while raw source remains available.

## Basic syntax

```js
function tag(s) { console.log(s[0] === undefined, s.raw[0]); } tag`\unicode`;
```

## How it works

- **invalid unicode:** invalid unicode.
- **invalid hex:** invalid hex.
- **valid escape:** valid escape.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-invalid-unicode.js](01-invalid-unicode.js) | Easy | invalid unicode |
| 02 | [02-invalid-hex.js](02-invalid-hex.js) | Easy | invalid hex |
| 03 | [03-valid-escape.js](03-valid-escape.js) | Easy | valid escape |
| 04 | [04-raw-newline.js](04-raw-newline.js) | Medium | raw newline |
| 05 | [05-substitutions-retained.js](05-substitutions-retained.js) | Medium | substitutions retained |
| 06 | [06-frozen-template.js](06-frozen-template.js) | Medium | frozen template |
| 07 | [07-template-caching.js](07-template-caching.js) | Hard | template caching |
| 08 | [08-tag-result-arbitrary.js](08-tag-result-arbitrary.js) | Hard | tag result arbitrary |
| 09 | [09-ordinary-literal-rejected.js](09-ordinary-literal-rejected.js) | Hard | ordinary literal rejected |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | DSL raw preservation |

## Run a program

From the repository root:

```sh
node tagged-template-escapes/01-invalid-unicode.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Observe undefined cooked values for invalid escapes while raw source remains available.

**What is the smallest example?** See Program 01, which demonstrates invalid unicode.

**Which edge case should I study?** Program 07 demonstrates template caching. template caching.

**How can it be used in a workflow?** Program 10 demonstrates DSL raw preservation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** raw newline. Expected output: "1 2".

**What does Program 05 demonstrate?** substitutions retained. Expected output: "true 7".

**What does Program 06 demonstrate?** frozen template. Expected output: "true true".

**What does Program 08 demonstrate?** tag result arbitrary. Expected output: "\\unicode".

**What does Program 09 demonstrate?** ordinary literal rejected. Expected output: "SyntaxError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
