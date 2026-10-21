# RegExp Scoped Modifiers

Edition: **ES2025**

## What is this feature?

Enable or disable i, m, and s flags within a pattern group.

## Basic syntax

```js
console.log(new RegExp("^(?i:a)b$").test("Ab"));
```

## How it works

- **scoped ignore case:** scoped ignore case.
- **outside case sensitive:** outside case sensitive.
- **disable ignore case:** disable ignore case.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-scoped-ignore-case.js](01-scoped-ignore-case.js) | Easy | scoped ignore case |
| 02 | [02-outside-case-sensitive.js](02-outside-case-sensitive.js) | Easy | outside case sensitive |
| 03 | [03-disable-ignore-case.js](03-disable-ignore-case.js) | Easy | disable ignore case |
| 04 | [04-disabled-mismatch.js](04-disabled-mismatch.js) | Medium | disabled mismatch |
| 05 | [05-scoped-dotall.js](05-scoped-dotall.js) | Medium | scoped dotAll |
| 06 | [06-outside-dotall.js](06-outside-dotall.js) | Medium | outside dotAll |
| 07 | [07-scoped-multiline.js](07-scoped-multiline.js) | Hard | scoped multiline |
| 08 | [08-combined-flags.js](08-combined-flags.js) | Hard | combined flags |
| 09 | [09-nested-modifier.js](09-nested-modifier.js) | Hard | nested modifier |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | case scoped prefix |

## Run a program

From the repository root:

```sh
node regexp-modifiers/01-scoped-ignore-case.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Enable or disable i, m, and s flags within a pattern group.

**What is the smallest example?** See Program 01, which demonstrates scoped ignore case.

**Which edge case should I study?** Program 07 demonstrates scoped multiline. scoped multiline.

**How can it be used in a workflow?** Program 10 demonstrates case scoped prefix.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** disabled mismatch. Expected output: "false".

**What does Program 05 demonstrate?** scoped dotAll. Expected output: "true".

**What does Program 06 demonstrate?** outside dotAll. Expected output: "false".

**What does Program 08 demonstrate?** combined flags. Expected output: "true".

**What does Program 09 demonstrate?** nested modifier. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
