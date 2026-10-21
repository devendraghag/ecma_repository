# Function call

Edition: **ES3**

## What is this feature?

Invoke a normal function with an explicit receiver and individual arguments.

## Basic syntax

```js
function read() { return this.name; } console.log(read.call({ name: "Asha" }));
```

## How it works

- **receiver:** receiver.
- **arguments:** arguments.
- **borrowing:** borrowing.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-receiver.js](01-receiver.js) | Easy | receiver |
| 02 | [02-arguments.js](02-arguments.js) | Easy | arguments |
| 03 | [03-borrowing.js](03-borrowing.js) | Easy | borrowing |
| 04 | [04-strict-null.js](04-strict-null.js) | Medium | strict null |
| 05 | [05-strict-primitive.js](05-strict-primitive.js) | Medium | strict primitive |
| 06 | [06-arrow-receiver.js](06-arrow-receiver.js) | Medium | arrow receiver |
| 07 | [07-array-like-join.js](07-array-like-join.js) | Hard | array like join |
| 08 | [08-object-tag.js](08-object-tag.js) | Hard | object tag |
| 09 | [09-safe-ownership.js](09-safe-ownership.js) | Hard | safe ownership |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | formatter |

## Run a program

From the repository root:

```sh
node function-call/01-receiver.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Invoke a normal function with an explicit receiver and individual arguments.

**What is the smallest example?** See Program 01, which demonstrates receiver.

**Which edge case should I study?** Program 07 demonstrates array like join. array like join.

**How can it be used in a workflow?** Program 10 demonstrates formatter.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** strict null. Expected output: "null".

**What does Program 05 demonstrate?** strict primitive. Expected output: "number".

**What does Program 06 demonstrate?** arrow receiver. Expected output: "5".

**What does Program 08 demonstrate?** object tag. Expected output: "[object Array]".

**What does Program 09 demonstrate?** safe ownership. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
