# JSON Modules and Import Attributes

Edition: **ES2025**

## What is this feature?

Import actual JSON data with a type attribute and distinguish it from executable modules.

## Basic syntax

```js
import settings from "./settings.json" with { type: "json" }; console.log(settings.mode);
```

## How it works

- **static import:** static import.
- **dynamic import:** dynamic import.
- **array data:** array data.

## Important rules

- JSON modules expose a default export. Use the type: json import attribute.
- Each example runs independently; mutations do not persist between processes.
- A JSON import is parsed data, not JavaScript source.
- This folder declares type: module so Node.js runs its .js files as ES modules.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-static-import.js](01-static-import.js) | Easy | static import |
| 02 | [02-dynamic-import.js](02-dynamic-import.js) | Easy | dynamic import |
| 03 | [03-array-data.js](03-array-data.js) | Easy | array data |
| 04 | [04-nested-data.js](04-nested-data.js) | Medium | nested data |
| 05 | [05-default-binding.js](05-default-binding.js) | Medium | default binding |
| 06 | [06-namespace-shape.js](06-namespace-shape.js) | Medium | namespace shape |
| 07 | [07-cache-identity.js](07-cache-identity.js) | Hard | cache identity |
| 08 | [08-data-mutable.js](08-data-mutable.js) | Hard | data mutable |
| 09 | [09-record-extraction.js](09-record-extraction.js) | Hard | record extraction |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | configured service |

## Run a program

From the repository root:

```sh
node json-modules/01-static-import.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Import actual JSON data with a type attribute and distinguish it from executable modules.

**What is the smallest example?** See Program 01, which demonstrates static import.

**Which edge case should I study?** Program 07 demonstrates cache identity. cache identity.

**How can it be used in a workflow?** Program 10 demonstrates configured service.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** nested data. Expected output: "8080".

**What does Program 05 demonstrate?** default binding. Expected output: "object".

**What does Program 06 demonstrate?** namespace shape. Expected output: "default".

**What does Program 08 demonstrate?** data mutable. Expected output: "test".

**What does Program 09 demonstrate?** record extraction. Expected output: "1,2".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
