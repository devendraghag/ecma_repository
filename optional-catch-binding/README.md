# Optional Catch Binding

Edition: **ES2019**

## What is this feature?

Handle failures without declaring an unused exception parameter.

## Basic syntax

```js
try { throw new Error("bad"); } catch { console.log("handled"); }
```

## How it works

- **basic catch:** basic catch.
- **parse fallback:** parse fallback.
- **success:** success.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-basic-catch.js](01-basic-catch.js) | Easy | basic catch |
| 02 | [02-parse-fallback.js](02-parse-fallback.js) | Easy | parse fallback |
| 03 | [03-success.js](03-success.js) | Easy | success |
| 04 | [04-finally.js](04-finally.js) | Medium | finally |
| 05 | [05-outer-binding.js](05-outer-binding.js) | Medium | outer binding |
| 06 | [06-return-fallback.js](06-return-fallback.js) | Medium | return fallback |
| 07 | [07-nested.js](07-nested.js) | Hard | nested |
| 08 | [08-no-local-parameter.js](08-no-local-parameter.js) | Hard | no local parameter |
| 09 | [09-valid-json.js](09-valid-json.js) | Hard | valid JSON |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | configuration fallback |

## Run a program

From the repository root:

```sh
node optional-catch-binding/01-basic-catch.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Handle failures without declaring an unused exception parameter.

**What is the smallest example?** See Program 01, which demonstrates basic catch.

**Which edge case should I study?** Program 07 demonstrates nested. nested.

**How can it be used in a workflow?** Program 10 demonstrates configuration fallback.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** finally. Expected output: "caught\ncleanup".

**What does Program 05 demonstrate?** outer binding. Expected output: "outer".

**What does Program 06 demonstrate?** return fallback. Expected output: "null".

**What does Program 08 demonstrate?** no local parameter. Expected output: "true".

**What does Program 09 demonstrate?** valid JSON. Expected output: "7".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
