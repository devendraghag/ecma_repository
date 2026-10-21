# Try Catch Finally

Edition: **ES3**

## What is this feature?

Handle synchronous errors and cleanup on success, failure, or return.

## Basic syntax

```js
try { throw new Error("failed"); } catch (e) { console.log(e.message); }
```

## How it works

- **catch:** catch.
- **success cleanup:** success cleanup.
- **error cleanup:** error cleanup.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-catch.js](01-catch.js) | Easy | catch |
| 02 | [02-success-cleanup.js](02-success-cleanup.js) | Easy | success cleanup |
| 03 | [03-error-cleanup.js](03-error-cleanup.js) | Easy | error cleanup |
| 04 | [04-return-cleanup.js](04-return-cleanup.js) | Medium | return cleanup |
| 05 | [05-rethrow.js](05-rethrow.js) | Medium | rethrow |
| 06 | [06-thrown-primitive.js](06-thrown-primitive.js) | Medium | thrown primitive |
| 07 | [07-typed-error.js](07-typed-error.js) | Hard | typed error |
| 08 | [08-return-override.js](08-return-override.js) | Hard | return override |
| 09 | [09-cleanup-failure.js](09-cleanup-failure.js) | Hard | cleanup failure |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | resource flag |

## Run a program

From the repository root:

```sh
node try-catch-finally/01-catch.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Handle synchronous errors and cleanup on success, failure, or return.

**What is the smallest example?** See Program 01, which demonstrates catch.

**Which edge case should I study?** Program 07 demonstrates typed error. typed error.

**How can it be used in a workflow?** Program 10 demonstrates resource flag.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** return cleanup. Expected output: "cleanup\n7".

**What does Program 05 demonstrate?** rethrow. Expected output: "TypeError".

**What does Program 06 demonstrate?** thrown primitive. Expected output: "message".

**What does Program 08 demonstrate?** return override. Expected output: "replacement".

**What does Program 09 demonstrate?** cleanup failure. Expected output: "cleanup".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
