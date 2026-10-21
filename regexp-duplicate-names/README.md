# RegExp Duplicate Named Groups

Edition: **ES2025**

## What is this feature?

Reuse a capture name in mutually exclusive alternatives and read the matched branch.

## Basic syntax

```js
const p=new RegExp("(?<x>a)|(?<x>b)"); console.log(p.exec("a").groups.x);
```

## How it works

- **first alternative:** first alternative.
- **second alternative:** second alternative.
- **no match:** no match.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-first-alternative.js](01-first-alternative.js) | Easy | first alternative |
| 02 | [02-second-alternative.js](02-second-alternative.js) | Easy | second alternative |
| 03 | [03-no-match.js](03-no-match.js) | Easy | no match |
| 04 | [04-global-alternatives.js](04-global-alternatives.js) | Medium | global alternatives |
| 05 | [05-replacement.js](05-replacement.js) | Medium | replacement |
| 06 | [06-indices.js](06-indices.js) | Medium | indices |
| 07 | [07-numeric-captures.js](07-numeric-captures.js) | Hard | numeric captures |
| 08 | [08-same-branch-invalid.js](08-same-branch-invalid.js) | Hard | same branch invalid |
| 09 | [09-case-flag.js](09-case-flag.js) | Hard | case flag |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | alternate ID formats |

## Run a program

From the repository root:

```sh
node regexp-duplicate-names/01-first-alternative.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Reuse a capture name in mutually exclusive alternatives and read the matched branch.

**What is the smallest example?** See Program 01, which demonstrates first alternative.

**Which edge case should I study?** Program 07 demonstrates numeric captures. numeric captures.

**How can it be used in a workflow?** Program 10 demonstrates alternate ID formats.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** global alternatives. Expected output: "a,b".

**What does Program 05 demonstrate?** replacement. Expected output: "[a][b]".

**What does Program 06 demonstrate?** indices. Expected output: "[0,1]".

**What does Program 08 demonstrate?** same branch invalid. Expected output: "SyntaxError".

**What does Program 09 demonstrate?** case flag. Expected output: "B".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
