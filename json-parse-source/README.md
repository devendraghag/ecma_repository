# JSON parse Source Access

Edition: **ES2026**

## What is this feature?

Read original primitive source text in the reviver context to avoid losing large integer digits.

## Basic syntax

```js
JSON.parse("42",(k,v,context)=>{console.log(context.source);return v;});
```

## How it works

- **number source:** number source.
- **string source:** string source.
- **boolean source:** boolean source.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-number-source.js](01-number-source.js) | Easy | number source |
| 02 | [02-string-source.js](02-string-source.js) | Easy | string source |
| 03 | [03-boolean-source.js](03-boolean-source.js) | Easy | boolean source |
| 04 | [04-null-source.js](04-null-source.js) | Medium | null source |
| 05 | [05-scientific-notation.js](05-scientific-notation.js) | Medium | scientific notation |
| 06 | [06-large-integer.js](06-large-integer.js) | Medium | large integer |
| 07 | [07-object-no-source.js](07-object-no-source.js) | Hard | object no source |
| 08 | [08-array-primitives.js](08-array-primitives.js) | Hard | array primitives |
| 09 | [09-whitespace-excluded.js](09-whitespace-excluded.js) | Hard | whitespace excluded |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | precise ID field |

## Run a program

From the repository root:

```sh
node json-parse-source/01-number-source.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Read original primitive source text in the reviver context to avoid losing large integer digits.

**What is the smallest example?** See Program 01, which demonstrates number source.

**Which edge case should I study?** Program 07 demonstrates object no source. object no source.

**How can it be used in a workflow?** Program 10 demonstrates precise ID field.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** null source. Expected output: "null".

**What does Program 05 demonstrate?** scientific notation. Expected output: "1000 1e3".

**What does Program 06 demonstrate?** large integer. Expected output: "9007199254740993".

**What does Program 08 demonstrate?** array primitives. Expected output: "1,2".

**What does Program 09 demonstrate?** whitespace excluded. Expected output: "42".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
