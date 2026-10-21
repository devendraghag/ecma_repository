# Switch Statements

Edition: **ES3**

## What is this feature?

Select strictly matching cases with explicit breaks and defaults.

## Basic syntax

```js
switch ("PAID") { case "PAID": console.log("SHIP"); break; default: console.log("WAIT"); }
```

## How it works

- **match:** match.
- **default:** default.
- **strict matching:** strict matching.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-match.js](01-match.js) | Easy | match |
| 02 | [02-default.js](02-default.js) | Easy | default |
| 03 | [03-strict-matching.js](03-strict-matching.js) | Easy | strict matching |
| 04 | [04-group-cases.js](04-group-cases.js) | Medium | group cases |
| 05 | [05-fallthrough.js](05-fallthrough.js) | Medium | fallthrough |
| 06 | [06-block-locals.js](06-block-locals.js) | Medium | block locals |
| 07 | [07-return.js](07-return.js) | Hard | return |
| 08 | [08-expression.js](08-expression.js) | Hard | expression |
| 09 | [09-boolean-dispatch.js](09-boolean-dispatch.js) | Hard | boolean dispatch |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | workflow |

## Run a program

From the repository root:

```sh
node switch/01-match.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Select strictly matching cases with explicit breaks and defaults.

**What is the smallest example?** See Program 01, which demonstrates match.

**Which edge case should I study?** Program 07 demonstrates return. return.

**How can it be used in a workflow?** Program 10 demonstrates workflow.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** group cases. Expected output: "WEEKEND".

**What does Program 05 demonstrate?** fallthrough. Expected output: "1,2".

**What does Program 06 demonstrate?** block locals. Expected output: "2".

**What does Program 08 demonstrate?** expression. Expected output: "three".

**What does Program 09 demonstrate?** boolean dispatch. Expected output: "B".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
