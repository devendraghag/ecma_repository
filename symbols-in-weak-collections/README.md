# Symbols in Weak Collections

Edition: **ES2023**

## What is this feature?

Use non-registered symbols in weak collections and weak references.

## Basic syntax

```js
const s=Symbol("id"),m=new WeakMap([[s,7]]); console.log(m.get(s));
```

## How it works

- **WeakMap key:** WeakMap key.
- **WeakSet member:** WeakSet member.
- **WeakRef symbol:** WeakRef symbol.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-weakmap-key.js](01-weakmap-key.js) | Easy | WeakMap key |
| 02 | [02-weakset-member.js](02-weakset-member.js) | Easy | WeakSet member |
| 03 | [03-weakref-symbol.js](03-weakref-symbol.js) | Easy | WeakRef symbol |
| 04 | [04-registered-key-rejected.js](04-registered-key-rejected.js) | Medium | registered key rejected |
| 05 | [05-registered-set-rejected.js](05-registered-set-rejected.js) | Medium | registered set rejected |
| 06 | [06-registered-ref-rejected.js](06-registered-ref-rejected.js) | Medium | registered ref rejected |
| 07 | [07-symbol-identity.js](07-symbol-identity.js) | Hard | symbol identity |
| 08 | [08-delete.js](08-delete.js) | Hard | delete |
| 09 | [09-registry-target.js](09-registry-target.js) | Hard | registry target |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | metadata |

## Run a program

From the repository root:

```sh
node symbols-in-weak-collections/01-weakmap-key.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use non-registered symbols in weak collections and weak references.

**What is the smallest example?** See Program 01, which demonstrates WeakMap key.

**Which edge case should I study?** Program 07 demonstrates symbol identity. symbol identity.

**How can it be used in a workflow?** Program 10 demonstrates metadata.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** registered key rejected. Expected output: "TypeError".

**What does Program 05 demonstrate?** registered set rejected. Expected output: "TypeError".

**What does Program 06 demonstrate?** registered ref rejected. Expected output: "TypeError".

**What does Program 08 demonstrate?** delete. Expected output: "true false".

**What does Program 09 demonstrate?** registry target. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
