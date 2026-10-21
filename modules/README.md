# ECMAScript Modules

Edition: **ES2015**

## What is this feature?

Use real imports, exports, live bindings, namespace objects, and dynamic loading.

## Basic syntax

```js
import { add } from "./support.js"; console.log(add(2, 3));
```

## How it works

- **named import:** named import.
- **default import:** default import.
- **namespace:** namespace.

## Important rules

- Imports are live read-only bindings. Exported objects can still be mutable.
- Static dependencies initialize before their consumer; top-level await delays dependent evaluation.
- The package.json in this folder makes .js files ES modules.
- This folder declares type: module so Node.js runs its .js files as ES modules.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-named-import.js](01-named-import.js) | Easy | named import |
| 02 | [02-default-import.js](02-default-import.js) | Easy | default import |
| 03 | [03-namespace.js](03-namespace.js) | Easy | namespace |
| 04 | [04-alias.js](04-alias.js) | Medium | alias |
| 05 | [05-live-binding.js](05-live-binding.js) | Medium | live binding |
| 06 | [06-reexport.js](06-reexport.js) | Medium | reexport |
| 07 | [07-namespace-reexport.js](07-namespace-reexport.js) | Hard | namespace reexport |
| 08 | [08-dynamic-import.js](08-dynamic-import.js) | Hard | dynamic import |
| 09 | [09-module-context.js](09-module-context.js) | Hard | module context |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | dependency initialization |

## Run a program

From the repository root:

```sh
node modules/01-named-import.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use real imports, exports, live bindings, namespace objects, and dynamic loading.

**What is the smallest example?** See Program 01, which demonstrates named import.

**Which edge case should I study?** Program 07 demonstrates namespace reexport. namespace reexport.

**How can it be used in a workflow?** Program 10 demonstrates dependency initialization.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** alias. Expected output: "9".

**What does Program 05 demonstrate?** live binding. Expected output: "0\n1".

**What does Program 06 demonstrate?** reexport. Expected output: "7".

**What does Program 08 demonstrate?** dynamic import. Expected output: "11".

**What does Program 09 demonstrate?** module context. Expected output: "true true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
