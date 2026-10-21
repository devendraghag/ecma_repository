# Dynamic import

Edition: **ES2020**

## What is this feature?

Load real ES modules asynchronously and inspect caching, namespaces, and failures.

## Basic syntax

```js
const m = await import("./support.js"); console.log(m.value);
```

## How it works

- **load:** load.
- **default:** default.
- **computed path:** computed path.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- This folder declares type: module so Node.js runs its .js files as ES modules.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-load.js](01-load.js) | Easy | load |
| 02 | [02-default.js](02-default.js) | Easy | default |
| 03 | [03-computed-path.js](03-computed-path.js) | Easy | computed path |
| 04 | [04-promise.js](04-promise.js) | Medium | promise |
| 05 | [05-namespace.js](05-namespace.js) | Medium | namespace |
| 06 | [06-cache-identity.js](06-cache-identity.js) | Medium | cache identity |
| 07 | [07-live-state.js](07-live-state.js) | Hard | live state |
| 08 | [08-missing-module.js](08-missing-module.js) | Hard | missing module |
| 09 | [09-parallel-loading.js](09-parallel-loading.js) | Hard | parallel loading |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | conditional feature |

## Run a program

From the repository root:

```sh
node dynamic-import/01-load.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Load real ES modules asynchronously and inspect caching, namespaces, and failures.

**What is the smallest example?** See Program 01, which demonstrates load.

**Which edge case should I study?** Program 07 demonstrates live state. live state.

**How can it be used in a workflow?** Program 10 demonstrates conditional feature.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** promise. Expected output: "true".

**What does Program 05 demonstrate?** namespace. Expected output: "function".

**What does Program 06 demonstrate?** cache identity. Expected output: "true".

**What does Program 08 demonstrate?** missing module. Expected output: "ERR_MODULE_NOT_FOUND".

**What does Program 09 demonstrate?** parallel loading. Expected output: "14".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
