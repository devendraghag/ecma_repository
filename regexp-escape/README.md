# RegExp escape

Edition: **ES2025**

## What is this feature?

Escape dynamic literal text before embedding it into a regex source.

## Basic syntax

```js
const p=new RegExp(RegExp.escape("a.b")); console.log(p.test("a.b"),p.test("axb"));
```

## How it works

- **dot literal:** dot literal.
- **plus literal:** plus literal.
- **parentheses:** parentheses.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-dot-literal.js](01-dot-literal.js) | Easy | dot literal |
| 02 | [02-plus-literal.js](02-plus-literal.js) | Easy | plus literal |
| 03 | [03-parentheses.js](03-parentheses.js) | Easy | parentheses |
| 04 | [04-brackets.js](04-brackets.js) | Medium | brackets |
| 05 | [05-hyphen.js](05-hyphen.js) | Medium | hyphen |
| 06 | [06-slash.js](06-slash.js) | Medium | slash |
| 07 | [07-leading-letter.js](07-leading-letter.js) | Hard | leading letter |
| 08 | [08-empty.js](08-empty.js) | Hard | empty |
| 09 | [09-backslash.js](09-backslash.js) | Hard | backslash |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | literal search |

## Run a program

From the repository root:

```sh
node regexp-escape/01-dot-literal.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Escape dynamic literal text before embedding it into a regex source.

**What is the smallest example?** See Program 01, which demonstrates dot literal.

**Which edge case should I study?** Program 07 demonstrates leading letter. leading letter.

**How can it be used in a workflow?** Program 10 demonstrates literal search.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** brackets. Expected output: "true".

**What does Program 05 demonstrate?** hyphen. Expected output: "true".

**What does Program 06 demonstrate?** slash. Expected output: "true".

**What does Program 08 demonstrate?** empty. Expected output: "0".

**What does Program 09 demonstrate?** backslash. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
