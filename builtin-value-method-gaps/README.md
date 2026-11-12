# Built-in Value and Conversion Methods

Edition: **ES1+**

## What is this feature?

Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins.

## Basic syntax

```js
const x = {}; console.log(Object.prototype.valueOf.call(x) === x, Object.prototype.toLocaleString.call(x));
```

## How it works

- **object prototype conversions:** object prototype conversions.
- **legacy getter and setter definitions:** legacy getter and setter definitions.
- **legacy accessor lookup:** legacy accessor lookup.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-object-prototype-conversions.js](01-object-prototype-conversions.js) | Easy | object prototype conversions |
| 02 | [02-legacy-getter-and-setter-definitions.js](02-legacy-getter-and-setter-definitions.js) | Easy | legacy getter and setter definitions |
| 03 | [03-legacy-accessor-lookup.js](03-legacy-accessor-lookup.js) | Easy | legacy accessor lookup |
| 04 | [04-boolean-conversions.js](04-boolean-conversions.js) | Medium | boolean conversions |
| 05 | [05-number-conversion-and-constants.js](05-number-conversion-and-constants.js) | Medium | number conversion and constants |
| 06 | [06-bigint-conversions-and-widths.js](06-bigint-conversions-and-widths.js) | Medium | bigint conversions and widths |
| 07 | [07-symbol-primitive-extraction.js](07-symbol-primitive-extraction.js) | Hard | symbol primitive extraction |
| 08 | [08-string-wrapper-and-locale-case.js](08-string-wrapper-and-locale-case.js) | Hard | string wrapper and locale case |
| 09 | [09-regexp-string-and-accessors.js](09-regexp-string-and-accessors.js) | Hard | regexp string and accessors |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | locale conversions |

## Run a program

From the repository root:

```sh
node builtin-value-method-gaps/01-object-prototype-conversions.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
