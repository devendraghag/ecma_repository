# Regular Expressions

Edition: **ES3**

## What is this feature?

Use matching, groups, assertions, quantifiers, flags, and stateful global searches.

## Basic syntax

```js
console.log(/cat/.test("a cat sleeps"));
```

## How it works

- **literal:** literal.
- **constructor:** constructor.
- **ignore case:** ignore case.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-literal.js](01-literal.js) | Easy | literal |
| 02 | [02-constructor.js](02-constructor.js) | Easy | constructor |
| 03 | [03-ignore-case.js](03-ignore-case.js) | Easy | ignore case |
| 04 | [04-digits.js](04-digits.js) | Medium | digits |
| 05 | [05-quantifier.js](05-quantifier.js) | Medium | quantifier |
| 06 | [06-capture.js](06-capture.js) | Medium | capture |
| 07 | [07-lookahead.js](07-lookahead.js) | Hard | lookahead |
| 08 | [08-global-state.js](08-global-state.js) | Hard | global state |
| 09 | [09-replacement.js](09-replacement.js) | Hard | replacement |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | validation |

## Run a program

From the repository root:

```sh
node regular-expressions/01-literal.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use matching, groups, assertions, quantifiers, flags, and stateful global searches.

**What is the smallest example?** See Program 01, which demonstrates literal.

**Which edge case should I study?** Program 07 demonstrates lookahead. lookahead.

**How can it be used in a workflow?** Program 10 demonstrates validation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** digits. Expected output: "true".

**What does Program 05 demonstrate?** quantifier. Expected output: "true".

**What does Program 06 demonstrate?** capture. Expected output: "ORD 42".

**What does Program 08 demonstrate?** global state. Expected output: "true 1\ntrue 2".

**What does Program 09 demonstrate?** replacement. Expected output: "Ghag, Asha".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
