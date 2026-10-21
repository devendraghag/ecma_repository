# Hashbang Scripts

Edition: **ES2023**

## What is this feature?

Put an interpreter directive on the first line of an executable script.

## Basic syntax

```js
console.log("Hello from a hashbang script");
```

## How it works

- **first line:** first line.
- **Node runtime:** Node runtime.
- **main script:** main script.

## Important rules

- The hashbang must be the first line: #!/usr/bin/env node.
- Run these files with node on Windows. Direct executable invocation additionally requires host permission and interpreter support.
- process, require, and __filename are Node.js host facilities used here to demonstrate executable scripts.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-first-line.js](01-first-line.js) | Easy | first line |
| 02 | [02-node-runtime.js](02-node-runtime.js) | Easy | Node runtime |
| 03 | [03-main-script.js](03-main-script.js) | Easy | main script |
| 04 | [04-script-path.js](04-script-path.js) | Medium | script path |
| 05 | [05-argument-array.js](05-argument-array.js) | Medium | argument array |
| 06 | [06-explicit-exit-status.js](06-explicit-exit-status.js) | Medium | explicit exit status |
| 07 | [07-standard-output.js](07-standard-output.js) | Hard | standard output |
| 08 | [08-working-directory.js](08-working-directory.js) | Hard | working directory |
| 09 | [09-script-location.js](09-script-location.js) | Hard | script location |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | CLI-style calculation |

## Run a program

From the repository root:

```sh
node hashbang/01-first-line.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Put an interpreter directive on the first line of an executable script.

**What is the smallest example?** See Program 01, which demonstrates first line.

**Which edge case should I study?** Program 07 demonstrates standard output. standard output.

**How can it be used in a workflow?** Program 10 demonstrates CLI-style calculation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** script path. Expected output: "true".

**What does Program 05 demonstrate?** argument array. Expected output: "true".

**What does Program 06 demonstrate?** explicit exit status. Expected output: "OK".

**What does Program 08 demonstrate?** working directory. Expected output: "string".

**What does Program 09 demonstrate?** script location. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
