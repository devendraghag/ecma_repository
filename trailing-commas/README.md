# Trailing Commas

Edition: **ES2017**

## What is this feature?

Use trailing commas in parameters and calls without introducing extra arguments.

## Basic syntax

```js
function f(a,) { return a; } console.log(f(1,));
```

## How it works

- **one parameter:** one parameter.
- **two parameters:** two parameters.
- **arrow:** arrow.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-one-parameter.js](01-one-parameter.js) | Easy | one parameter |
| 02 | [02-two-parameters.js](02-two-parameters.js) | Easy | two parameters |
| 03 | [03-arrow.js](03-arrow.js) | Easy | arrow |
| 04 | [04-argument-count.js](04-argument-count.js) | Medium | argument count |
| 05 | [05-default.js](05-default.js) | Medium | default |
| 06 | [06-method.js](06-method.js) | Medium | method |
| 07 | [07-destructured.js](07-destructured.js) | Hard | destructured |
| 08 | [08-length.js](08-length.js) | Hard | length |
| 09 | [09-rest-comma-invalid.js](09-rest-comma-invalid.js) | Hard | rest comma invalid |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | multiline config call |

## Run a program

From the repository root:

```sh
node trailing-commas/01-one-parameter.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use trailing commas in parameters and calls without introducing extra arguments.

**What is the smallest example?** See Program 01, which demonstrates one parameter.

**Which edge case should I study?** Program 07 demonstrates destructured. destructured.

**How can it be used in a workflow?** Program 10 demonstrates multiline config call.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** argument count. Expected output: "1".

**What does Program 05 demonstrate?** default. Expected output: "7".

**What does Program 06 demonstrate?** method. Expected output: "5".

**What does Program 08 demonstrate?** length. Expected output: "2".

**What does Program 09 demonstrate?** rest comma invalid. Expected output: "SyntaxError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
