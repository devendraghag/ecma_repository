# Function bind

Edition: **ES5**

## What is this feature?

Create a bound receiver and partially apply leading arguments.

## Basic syntax

```js
function read() { return this.name; } console.log(read.bind({ name: "Asha" })());
```

## How it works

- **receiver:** receiver.
- **partial arguments:** partial arguments.
- **detached method:** detached method.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-receiver.js](01-receiver.js) | Easy | receiver |
| 02 | [02-partial-arguments.js](02-partial-arguments.js) | Easy | partial arguments |
| 03 | [03-detached-method.js](03-detached-method.js) | Easy | detached method |
| 04 | [04-second-bind.js](04-second-bind.js) | Medium | second bind |
| 05 | [05-live-object.js](05-live-object.js) | Medium | live object |
| 06 | [06-name.js](06-name.js) | Medium | name |
| 07 | [07-length.js](07-length.js) | Hard | length |
| 08 | [08-constructor.js](08-constructor.js) | Hard | constructor |
| 09 | [09-arrow-unchanged.js](09-arrow-unchanged.js) | Hard | arrow unchanged |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | callback |

## Run a program

From the repository root:

```sh
node function-bind/01-receiver.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Create a bound receiver and partially apply leading arguments.

**What is the smallest example?** See Program 01, which demonstrates receiver.

**Which edge case should I study?** Program 07 demonstrates length. length.

**How can it be used in a workflow?** Program 10 demonstrates callback.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** second bind. Expected output: "1".

**What does Program 05 demonstrate?** live object. Expected output: "9".

**What does Program 06 demonstrate?** name. Expected output: "bound greet".

**What does Program 08 demonstrate?** constructor. Expected output: "Asha true".

**What does Program 09 demonstrate?** arrow unchanged. Expected output: "7".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
