# Function toString

Edition: **ES2019**

## What is this feature?

Inspect function source while distinguishing native or bound placeholders.

## Basic syntax

```js
function greet() { return 7; } console.log(greet.toString().includes("return 7"));
```

## How it works

- **declaration source:** declaration source.
- **arrow source:** arrow source.
- **comments preserved:** comments preserved.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-declaration-source.js](01-declaration-source.js) | Easy | declaration source |
| 02 | [02-arrow-source.js](02-arrow-source.js) | Easy | arrow source |
| 03 | [03-comments-preserved.js](03-comments-preserved.js) | Easy | comments preserved |
| 04 | [04-native-placeholder.js](04-native-placeholder.js) | Medium | native placeholder |
| 05 | [05-bound-placeholder.js](05-bound-placeholder.js) | Medium | bound placeholder |
| 06 | [06-method-source.js](06-method-source.js) | Medium | method source |
| 07 | [07-class-source.js](07-class-source.js) | Hard | class source |
| 08 | [08-async-source.js](08-async-source.js) | Hard | async source |
| 09 | [09-generator-source.js](09-generator-source.js) | Hard | generator source |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | inspection not execution |

## Run a program

From the repository root:

```sh
node function-to-string/01-declaration-source.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Inspect function source while distinguishing native or bound placeholders.

**What is the smallest example?** See Program 01, which demonstrates declaration source.

**Which edge case should I study?** Program 07 demonstrates class source. class source.

**How can it be used in a workflow?** Program 10 demonstrates inspection not execution.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** native placeholder. Expected output: "true".

**What does Program 05 demonstrate?** bound placeholder. Expected output: "true".

**What does Program 06 demonstrate?** method source. Expected output: "true".

**What does Program 08 demonstrate?** async source. Expected output: "true".

**What does Program 09 demonstrate?** generator source. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
