# First reference scenarios

These are eleven scenarios: six introductory intentions, four Concurrency examples carried forward from RIM, and one two-intention composition.

| Scenario | Inferred topology | Family / strategy | Status |
| --- | --- | --- | --- |
| Array to sequence | 0 → 1 | source.adapt (API boundary) | Resolved |
| Double numbers | 1 → 1 | VAL.Project | Resolved |
| First five numbers | 1 → 1 | LIF.Take | Resolved |
| Share results | 1 → N runtime | SHR | Partial |
| Combine inputs | N → 1 | COO | Partial |
| Render values | 1 → 0 | Consumption boundary | Resolved |
| Overlap | 1 → 1 expansion + flattening | CON.Overlap | Resolved |
| Latest | 1 → 1 expansion + flattening | CON.Latest | Resolved |
| Queue | 1 → 1 expansion + flattening | CON.Queue | Resolved |
| Ignore | 1 → 1 expansion + flattening | CON.Ignore | Resolved |
| Array and double | 0 → 1 followed by 1 → 1 | source.adapt → VAL.Project | Resolved |

Resolved means the curated local semantic rule matches, not complete business acceptance or runtime verification.

## Worked scenario — array and double

```gherkin
Given I have an array of numbers called numbers but no Observable
When a consumer requests the numbers as a stream
Then provide each array element in order and complete after the final element
And emit twice the value of every element in the resulting stream
```

The reference normalizer (manual) separates adaptation and projection. Both unit IDs retain their clause traces.

```text
0 → 1 | source.adapt | numbers
1 → 1 | VAL.Project  | fn = n → n × 2
```

The existing Topology and Policy Grammar provides production/mode=adapt and project/form=function. At a later realization stage, the familiar candidate would be:

```ts
const numbers$ = from(numbers).pipe(map(n => n * 2));
```

This code is explanatory, not emitted or executed by RSG. The array source is an on-demand description; connection starts execution. No sharing is inferred.

Try:

```sh
node infer.mjs array-and-double
node infer.mjs share
node infer.mjs combine
node verify.mjs
```

The share and combine cases demonstrate why correct partial knowledge is preferable to an unjustified operator choice. The fixture intentionally leaves retention/connection and coordination policy unspecified.

See [reference-cases.json](reference-cases.json), [expected.json](expected.json) and [negative-cases.json](negative-cases.json). Evidence is stored in [../evidence/pinned.json](../evidence/pinned.json).
