# Direct and Indirect eval

Edition: **ES1+**

## What is this feature?

Evaluate trusted literals while comparing lexical scope with global evaluation.

## Basic syntax

```js
console.log(eval("2 + 3"));
```

## How it works

- **expression:** expression.
- **direct local:** direct local.
- **indirect global:** indirect global.

## Important rules

- Evaluate only trusted source. Parse data with JSON.parse rather than eval.
- Indirect eval operates globally; direct eval can see local scope.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-expression.js](01-expression.js) | Easy | expression |
| 02 | [02-direct-local.js](02-direct-local.js) | Easy | direct local |
| 03 | [03-indirect-global.js](03-indirect-global.js) | Easy | indirect global |
| 04 | [04-strict-isolation.js](04-strict-isolation.js) | Medium | strict isolation |
| 05 | [05-parse-error.js](05-parse-error.js) | Medium | parse error |
| 06 | [06-json-alternative.js](06-json-alternative.js) | Medium | JSON alternative |
| 07 | [07-completion.js](07-completion.js) | Hard | completion |
| 08 | [08-global-var-redeclaration.js](08-global-var-redeclaration.js) | Hard | global var redeclaration |
| 09 | [09-lexical-isolation.js](09-lexical-isolation.js) | Hard | lexical isolation |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | dispatch alternative |

## Run a program

From the repository root:

```sh
node eval/01-expression.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Evaluate trusted literals while comparing lexical scope with global evaluation.

**What is the smallest example?** See Program 01, which demonstrates expression.

**Which edge case should I study?** Program 07 demonstrates completion. completion.

**How can it be used in a workflow?** Program 10 demonstrates dispatch alternative.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** strict isolation. Expected output: "undefined".

**What does Program 05 demonstrate?** parse error. Expected output: "SyntaxError".

**What does Program 06 demonstrate?** JSON alternative. Expected output: "1".

**What does Program 08 demonstrate?** global var redeclaration. Expected output: "2".

**What does Program 09 demonstrate?** lexical isolation. Expected output: "undefined".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
