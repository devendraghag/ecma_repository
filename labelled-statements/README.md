# Labelled Statements

Edition: **ES3**

## What is this feature?

Exit enclosing blocks and control outer loop iterations.

## Basic syntax

```js
done: { console.log("start"); break done; console.log("never"); }
```

## How it works

- **block exit:** block exit.
- **outer break:** outer break.
- **search:** search.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-block-exit.js](01-block-exit.js) | Easy | block exit |
| 02 | [02-outer-break.js](02-outer-break.js) | Easy | outer break |
| 03 | [03-search.js](03-search.js) | Easy | search |
| 04 | [04-outer-continue.js](04-outer-continue.js) | Medium | outer continue |
| 05 | [05-skip-row.js](05-skip-row.js) | Medium | skip row |
| 06 | [06-local-break.js](06-local-break.js) | Medium | local break |
| 07 | [07-nested-block.js](07-nested-block.js) | Hard | nested block |
| 08 | [08-pair-search.js](08-pair-search.js) | Hard | pair search |
| 09 | [09-validation.js](09-validation.js) | Hard | validation |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | inventory |

## Run a program

From the repository root:

```sh
node labelled-statements/01-block-exit.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Exit enclosing blocks and control outer loop iterations.

**What is the smallest example?** See Program 01, which demonstrates block exit.

**Which edge case should I study?** Program 07 demonstrates nested block. nested block.

**How can it be used in a workflow?** Program 10 demonstrates inventory.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** outer continue. Expected output: "1\n3".

**What does Program 05 demonstrate?** skip row. Expected output: "2,1".

**What does Program 06 demonstrate?** local break. Expected output: "3".

**What does Program 08 demonstrate?** pair search. Expected output: "2:5".

**What does Program 09 demonstrate?** validation. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
