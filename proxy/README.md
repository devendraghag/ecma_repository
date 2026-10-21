# Proxy

Edition: **ES2015**

## What is this feature?

Intercept object operations while preserving invariants and forwarding with Reflect.

## Basic syntax

```js
const x = new Proxy({ value: 1 }, { get(target, key) { return Reflect.get(target, key); } }); console.log(x.value);
```

## How it works

- **get:** get.
- **default get:** default get.
- **set validation:** set validation.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-get.js](01-get.js) | Easy | get |
| 02 | [02-default-get.js](02-default-get.js) | Easy | default get |
| 03 | [03-set-validation.js](03-set-validation.js) | Easy | set validation |
| 04 | [04-has.js](04-has.js) | Medium | has |
| 05 | [05-delete.js](05-delete.js) | Medium | delete |
| 06 | [06-ownkeys.js](06-ownkeys.js) | Medium | ownKeys |
| 07 | [07-apply-trap.js](07-apply-trap.js) | Hard | apply trap |
| 08 | [08-construct-trap.js](08-construct-trap.js) | Hard | construct trap |
| 09 | [09-revocable.js](09-revocable.js) | Hard | revocable |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | read audit |

## Run a program

From the repository root:

```sh
node proxy/01-get.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Intercept object operations while preserving invariants and forwarding with Reflect.

**What is the smallest example?** See Program 01, which demonstrates get.

**Which edge case should I study?** Program 07 demonstrates apply trap. apply trap.

**How can it be used in a workflow?** Program 10 demonstrates read audit.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** has. Expected output: "false".

**What does Program 05 demonstrate?** delete. Expected output: "true 0".

**What does Program 06 demonstrate?** ownKeys. Expected output: "b,a".

**What does Program 08 demonstrate?** construct trap. Expected output: "7".

**What does Program 09 demonstrate?** revocable. Expected output: "1\nTypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
