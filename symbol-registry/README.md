# Symbol Registry

Edition: **ES2015**

## What is this feature?

Compare unique symbols with shared symbols from the global registry.

## Basic syntax

```js
console.log(Symbol("id") === Symbol("id"));
```

## How it works

- **unique:** unique.
- **registered:** registered.
- **key lookup:** key lookup.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-unique.js](01-unique.js) | Easy | unique |
| 02 | [02-registered.js](02-registered.js) | Easy | registered |
| 03 | [03-key-lookup.js](03-key-lookup.js) | Easy | key lookup |
| 04 | [04-unregistered-key.js](04-unregistered-key.js) | Medium | unregistered key |
| 05 | [05-description-not-key.js](05-description-not-key.js) | Medium | description not key |
| 06 | [06-object-key.js](06-object-key.js) | Medium | object key |
| 07 | [07-different-keys.js](07-different-keys.js) | Hard | different keys |
| 08 | [08-conversion.js](08-conversion.js) | Hard | conversion |
| 09 | [09-invalid-lookup.js](09-invalid-lookup.js) | Hard | invalid lookup |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | shared metadata |

## Run a program

From the repository root:

```sh
node symbol-registry/01-unique.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare unique symbols with shared symbols from the global registry.

**What is the smallest example?** See Program 01, which demonstrates unique.

**Which edge case should I study?** Program 07 demonstrates different keys. different keys.

**How can it be used in a workflow?** Program 10 demonstrates shared metadata.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** unregistered key. Expected output: "undefined".

**What does Program 05 demonstrate?** description not key. Expected output: "id undefined".

**What does Program 06 demonstrate?** object key. Expected output: "42".

**What does Program 08 demonstrate?** conversion. Expected output: "Symbol(id)".

**What does Program 09 demonstrate?** invalid lookup. Expected output: "TypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
