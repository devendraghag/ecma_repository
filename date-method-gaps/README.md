# Date Method Coverage Gaps

Edition: **ES1+**

## What is this feature?

Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples.

## Basic syntax

```js
const d = new Date(2024, 0, 15, 12); console.log(d.getDate(), d.getDay(), d.getFullYear(), d.getMonth());
```

## How it works

- **calendar getters:** calendar getters.
- **time getters:** time getters.
- **UTC getters:** UTC getters.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-calendar-getters.js](01-calendar-getters.js) | Easy | calendar getters |
| 02 | [02-time-getters.js](02-time-getters.js) | Easy | time getters |
| 03 | [03-utc-getters.js](03-utc-getters.js) | Easy | UTC getters |
| 04 | [04-utc-setters.js](04-utc-setters.js) | Medium | UTC setters |
| 05 | [05-local-setters.js](05-local-setters.js) | Medium | local setters |
| 06 | [06-time-setters.js](06-time-setters.js) | Medium | time setters |
| 07 | [07-epoch-setter-and-valueof.js](07-epoch-setter-and-valueof.js) | Hard | epoch setter and valueOf |
| 08 | [08-date-string-conversions.js](08-date-string-conversions.js) | Hard | date string conversions |
| 09 | [09-locale-conversions-and-timezone-offset.js](09-locale-conversions-and-timezone-offset.js) | Hard | locale conversions and timezone offset |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | constructor rollover and offset parsing |

## Run a program

From the repository root:

```sh
node date-method-gaps/01-calendar-getters.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
