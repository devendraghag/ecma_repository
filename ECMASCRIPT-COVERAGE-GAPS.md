# Remaining ECMAScript Coverage Gaps

Audit date: 2026-10-21. Scope: ECMA-262 editions ES1 through ES2026.

## Method

Parsed 2069 example/support .js and .mjs files, excluding scripts and unsolved practice files. Compared public API headings in the official ES2026 specification with static member references and inferred receiver types. Then manually reviewed candidates to remove false positives (Error.toString, array some, Promise catch/finally). Syntax with JSON import attributes was normalized only for the older analysis parser, not changed in programs.

This records explicit demonstration gaps, not proof that a language behavior never occurs implicitly. It is not a conformance suite for every normative rule, possible input, or host environment. Original edition assignments for minor historic semantic changes are not inferred from folder names.

## Missing explicit method demonstrations

76 API entries below, including four legacy Object accessor helpers. Values converted implicitly by operators can still exercise a method indirectly.

### Object

| API | Specification section |
|---|---|
| `Object.prototype.toLocaleString()` | 20.1.3.5 |
| `Object.prototype.valueOf()` | 20.1.3.7 |
| `Object.prototype.__defineGetter__()` | 20.1.3.9.1 |
| `Object.prototype.__defineSetter__()` | 20.1.3.9.2 |
| `Object.prototype.__lookupGetter__()` | 20.1.3.9.3 |
| `Object.prototype.__lookupSetter__()` | 20.1.3.9.4 |

### Boolean

| API | Specification section |
|---|---|
| `Boolean.prototype.toString()` | 20.3.3.2 |
| `Boolean.prototype.valueOf()` | 20.3.3.3 |

### Symbol

| API | Specification section |
|---|---|
| `Symbol.prototype.valueOf()` | 20.4.3.4 |

### Number

| API | Specification section |
|---|---|
| `Number.prototype.toLocaleString()` | 21.1.3.4 |
| `Number.prototype.valueOf()` | 21.1.3.7 |

### BigInt

| API | Specification section |
|---|---|
| `BigInt.asIntN()` | 21.2.2.1 |
| `BigInt.asUintN()` | 21.2.2.2 |
| `BigInt.prototype.toLocaleString()` | 21.2.3.2 |
| `BigInt.prototype.valueOf()` | 21.2.3.4 |

### Date

| API | Specification section |
|---|---|
| `Date.prototype.getDate()` | 21.4.4.2 |
| `Date.prototype.getDay()` | 21.4.4.3 |
| `Date.prototype.getFullYear()` | 21.4.4.4 |
| `Date.prototype.getMilliseconds()` | 21.4.4.6 |
| `Date.prototype.getMinutes()` | 21.4.4.7 |
| `Date.prototype.getMonth()` | 21.4.4.8 |
| `Date.prototype.getSeconds()` | 21.4.4.9 |
| `Date.prototype.getTimezoneOffset()` | 21.4.4.11 |
| `Date.prototype.getUTCDay()` | 21.4.4.13 |
| `Date.prototype.getUTCMilliseconds()` | 21.4.4.16 |
| `Date.prototype.getUTCMinutes()` | 21.4.4.17 |
| `Date.prototype.getUTCSeconds()` | 21.4.4.19 |
| `Date.prototype.setDate()` | 21.4.4.20 |
| `Date.prototype.setFullYear()` | 21.4.4.21 |
| `Date.prototype.setHours()` | 21.4.4.22 |
| `Date.prototype.setMilliseconds()` | 21.4.4.23 |
| `Date.prototype.setMinutes()` | 21.4.4.24 |
| `Date.prototype.setMonth()` | 21.4.4.25 |
| `Date.prototype.setSeconds()` | 21.4.4.26 |
| `Date.prototype.setTime()` | 21.4.4.27 |
| `Date.prototype.setUTCFullYear()` | 21.4.4.29 |
| `Date.prototype.setUTCHours()` | 21.4.4.30 |
| `Date.prototype.setUTCMilliseconds()` | 21.4.4.31 |
| `Date.prototype.setUTCMinutes()` | 21.4.4.32 |
| `Date.prototype.setUTCMonth()` | 21.4.4.33 |
| `Date.prototype.setUTCSeconds()` | 21.4.4.34 |
| `Date.prototype.toDateString()` | 21.4.4.35 |
| `Date.prototype.toLocaleDateString()` | 21.4.4.38 |
| `Date.prototype.toLocaleTimeString()` | 21.4.4.40 |
| `Date.prototype.toString()` | 21.4.4.41 |
| `Date.prototype.toTimeString()` | 21.4.4.42 |
| `Date.prototype.toUTCString()` | 21.4.4.43 |
| `Date.prototype.valueOf()` | 21.4.4.44 |

### String

| API | Specification section |
|---|---|
| `String.prototype.toLocaleUpperCase()` | 22.1.3.27 |
| `String.prototype.toString()` | 22.1.3.29 |
| `String.prototype.valueOf()` | 22.1.3.35 |

### RegExp

| API | Specification section |
|---|---|
| `RegExp.prototype.toString()` | 22.2.6.17 |

### Array

| API | Specification section |
|---|---|
| `Array.prototype.toLocaleString()` | 23.1.3.32 |
| `Array.prototype.toString()` | 23.1.3.36 |

### Typed arrays

| API | Specification section |
|---|---|
| `TypedArray.from()` | 23.2.2.1 |
| `TypedArray.of()` | 23.2.2.2 |
| `TypedArray.prototype.copyWithin()` | 23.2.3.6 |
| `TypedArray.prototype.entries()` | 23.2.3.7 |
| `TypedArray.prototype.every()` | 23.2.3.8 |
| `TypedArray.prototype.fill()` | 23.2.3.9 |
| `TypedArray.prototype.filter()` | 23.2.3.10 |
| `TypedArray.prototype.find()` | 23.2.3.11 |
| `TypedArray.prototype.findIndex()` | 23.2.3.12 |
| `TypedArray.prototype.forEach()` | 23.2.3.15 |
| `TypedArray.prototype.includes()` | 23.2.3.16 |
| `TypedArray.prototype.indexOf()` | 23.2.3.17 |
| `TypedArray.prototype.keys()` | 23.2.3.19 |
| `TypedArray.prototype.lastIndexOf()` | 23.2.3.20 |
| `TypedArray.prototype.map()` | 23.2.3.22 |
| `TypedArray.prototype.reduceRight()` | 23.2.3.24 |
| `TypedArray.prototype.reverse()` | 23.2.3.25 |
| `TypedArray.prototype.some()` | 23.2.3.28 |
| `TypedArray.prototype.sort()` | 23.2.3.29 |
| `TypedArray.prototype.toLocaleString()` | 23.2.3.31 |
| `TypedArray.prototype.toString()` | 23.2.3.34 |
| `TypedArray.prototype.values()` | 23.2.3.35 |

## Additional absent explicit property demonstrations

- Number.MAX_VALUE, Number.MIN_VALUE, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY. Global NaN and infinity values are already demonstrated.
- RegExp getters: dotAll, global, ignoreCase, multiline, source. Their related matching behavior is partly or fully present.
- DataView byteLength and byteOffset accessors; binary buffer and view fundamentals are already covered.

## Missing or partial language/behavior demonstrations

| Area | Remaining gap |
|---|---|
| Statements | debugger and standalone empty statements have no example AST nodes |
| Operators | != and compound bitwise assignments \|=, ^=, <<=, >>=, >>>= have no example operations |
| Lexical grammar | Automatic semicolon insertion hazards, restricted return-newline/throw-newline productions, ordinary-string line continuation and escaped identifiers lack dedicated demonstrations |
| Binding rules | var hoisting before initialization, duplicate lexical declarations and selected strict/non-simple parameter restrictions lack dedicated comparisons |
| Wrappers | Boolean object truthiness and Number/Boolean/Symbol/BigInt wrapper value extraction lack dedicated examples |
| Modules | Side-effect-only static imports and export-star declarations are absent; cycles, import-binding assignment failures, namespace restrictions and failed async dependency initialization lack dedicated examples |
| Proxies | defineProperty, getOwnPropertyDescriptor, getPrototypeOf, setPrototypeOf, isExtensible, preventExtensions traps lack explicit handler examples |
| Classes | Initialization order, derived-field initialization versus inherited setters and private-member wrong-receiver errors lack focused comparisons |
| Iterators | Subclassing the abstract Iterator constructor and iterator-helper cleanup/error paths lack focused examples |
| Function constructors | Dynamic GeneratorFunction, AsyncFunction and AsyncGeneratorFunction construction lack examples; declarations are already present |
| Promises | Job/microtask ordering, self-resolution rejection and empty Promise.race behavior lack dedicated demonstrations |
| Regex | Negative lookahead, lazy quantifiers and numeric pattern backreferences lack focused examples; match/search currently demonstrate custom hooks rather than normal regex use |
| Shared memory | Single-agent shared views and atomic operations are covered; real multi-agent coordination is not demonstrated (workers are host APIs) |
| Dates | Methods listed above plus constructor overloads, DST/calendar rollover and offset handling need further examples |

## Legacy compatibility material without programs

These are compatibility topics, not recommended modern patterns: escape/unescape; String.substr, trimLeft/trimRight and HTML-wrapper methods; Date.getYear, setYear, toGMTString; RegExp.compile; Object.prototype.__proto__ accessor; legacy octal and escape syntax; HTML-like comments; Annex B block-function/global behavior. Object legacy accessor helper methods are included in the table above. A trusted with-statement example already exists in symbol-hooks.

## Present but not execution-verified on this runtime

The last new-course verification used v24.22.0: 1130 passed, 60 skipped, 0 failed. The following six topics already have programs, but this runtime lacks their native APIs:

- [iterator-concat](iterator-concat/README.md)
- [map-get-or-insert](map-get-or-insert/README.md)
- [math-sum-precise](math-sum-precise/README.md)
- [uint8array-base64](uint8array-base64/README.md)
- [uint8array-hex](uint8array-hex/README.md)
- [weakmap-get-or-insert](weakmap-get-or-insert/README.md)

Do not classify these as missing programs. No polyfill is substituted. This audit did not rerun the unchanged execution suite.

## Official references

- [Edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)
- [Fundamental objects](https://tc39.es/ecma262/2026/multipage/fundamental-objects.html)
- [Numbers and dates](https://tc39.es/ecma262/2026/multipage/numbers-and-dates.html)
- [Text processing](https://tc39.es/ecma262/2026/multipage/text-processing.html)
- [Indexed collections](https://tc39.es/ecma262/2026/multipage/indexed-collections.html)
- [Statements](https://tc39.es/ecma262/2026/multipage/ecmascript-language-statements-and-declarations.html)
- [Lexical grammar](https://tc39.es/ecma262/2026/multipage/ecmascript-language-lexical-grammar.html)
- [Modules](https://tc39.es/ecma262/2026/multipage/ecmascript-language-scripts-and-modules.html)
- [Legacy browser compatibility](https://tc39.es/ecma262/2026/multipage/additional-ecmascript-features-for-web-browsers.html)

ECMA-402 Intl and host APIs such as DOM, fetch, workers, timers and Node facilities are outside the ECMA-262 feature count. ES2027 proposals are excluded.
