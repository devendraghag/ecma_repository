# Raw JSON

Edition: **ES2026**

## What is this feature?

Embed validated primitive JSON text into serialization without number precision loss.

## Basic syntax

```js
console.log(JSON.stringify({n:JSON.rawJSON("9007199254740993")}));
```

## How it works

- **raw number:** raw number.
- **raw predicate:** raw predicate.
- **plain predicate:** plain predicate.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-raw-number.js](01-raw-number.js) | Easy | raw number |
| 02 | [02-raw-predicate.js](02-raw-predicate.js) | Easy | raw predicate |
| 03 | [03-plain-predicate.js](03-plain-predicate.js) | Easy | plain predicate |
| 04 | [04-boolean.js](04-boolean.js) | Medium | boolean |
| 05 | [05-null.js](05-null.js) | Medium | null |
| 06 | [06-string.js](06-string.js) | Medium | string |
| 07 | [07-array-disallowed.js](07-array-disallowed.js) | Hard | array disallowed |
| 08 | [08-object-disallowed.js](08-object-disallowed.js) | Hard | object disallowed |
| 09 | [09-frozen-wrapper.js](09-frozen-wrapper.js) | Hard | frozen wrapper |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | BigInt replacer |

## Run a program

From the repository root:

```sh
node json-raw/01-raw-number.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Embed validated primitive JSON text into serialization without number precision loss.

**What is the smallest example?** See Program 01, which demonstrates raw number.

**Which edge case should I study?** Program 07 demonstrates array disallowed. array disallowed.

**How can it be used in a workflow?** Program 10 demonstrates BigInt replacer.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** boolean. Expected output: "true".

**What does Program 05 demonstrate?** null. Expected output: "null".

**What does Program 06 demonstrate?** string. Expected output: "\"hello\"".

**What does Program 08 demonstrate?** object disallowed. Expected output: "SyntaxError".

**What does Program 09 demonstrate?** frozen wrapper. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
