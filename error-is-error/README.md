# Error isError

Edition: **ES2026**

## What is this feature?

Identify actual Error instances by their internal error identity rather than prototype imitation.

## Basic syntax

```js
console.log(Error.isError(new Error("bad")));
```

## How it works

- **Error:** Error.
- **TypeError:** TypeError.
- **AggregateError:** AggregateError.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-error.js](01-error.js) | Easy | Error |
| 02 | [02-typeerror.js](02-typeerror.js) | Easy | TypeError |
| 03 | [03-aggregateerror.js](03-aggregateerror.js) | Easy | AggregateError |
| 04 | [04-plain-object.js](04-plain-object.js) | Medium | plain object |
| 05 | [05-prototype-imitation.js](05-prototype-imitation.js) | Medium | prototype imitation |
| 06 | [06-null.js](06-null.js) | Medium | null |
| 07 | [07-string.js](07-string.js) | Hard | string |
| 08 | [08-subclass.js](08-subclass.js) | Hard | subclass |
| 09 | [09-proxy.js](09-proxy.js) | Hard | proxy |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | normalize failure |

## Run a program

From the repository root:

```sh
node error-is-error/01-error.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Identify actual Error instances by their internal error identity rather than prototype imitation.

**What is the smallest example?** See Program 01, which demonstrates Error.

**Which edge case should I study?** Program 07 demonstrates string. string.

**How can it be used in a workflow?** Program 10 demonstrates normalize failure.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** plain object. Expected output: "false".

**What does Program 05 demonstrate?** prototype imitation. Expected output: "false".

**What does Program 06 demonstrate?** null. Expected output: "false".

**What does Program 08 demonstrate?** subclass. Expected output: "true".

**What does Program 09 demonstrate?** proxy. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
