# Semantic Grammar v0.1

## Semantic interpretation is not syntax parsing

Readable Business BDD remains the user's language. Our existing Convertible BDD grammar parses its own restricted language into a BDD AST and Machine Semantic Model. RSG does not modify it. Instead, an LLM or human identifies normalized semantic facts with exact source-clause references. The deterministic inference function accepts those facts, not prose.

### Input

A scenario contains an ordered set of normalized intention units. Each unit contains a unique ID, predecessor unit IDs, and facts. Every fact has a name, typed value and one or more original BDD clause IDs. Input/output classify the role of the object at the local intention boundary; they do not count emitted values.

| Semantic dimension | Examples |
| --- | --- |
| input / output | array, stream, streams, consumers, effect |
| operation | adapt, compute, retain-prefix, share-execution, coordinate, consume, execute-work |
| scope | each-element, each-value, prefix, active-work |
| order / termination | input-order, arrival-order, complete at limit, complete on exhaustion |
| work admission | start-with-current, replace-current, defer-new, reject-new |
| ownership / constraints | one-upstream, capacity, queue at capacity, release after successful completion |
| domain operands | named collection, projection expression, count, producer, consumer |

See [grammar.json](spec/grammar.json) for the actual field domains and the ten rules. A projection is a symbolic function reference or a multiplication expression. No user expression is evaluated.

### Rule format

A rule consists of an ID, exact predicates over normalized facts, parameter extraction, target topology/family/strategy, references to existing legal grammar cases, and questions where the meaning remains incomplete. No rule selects an operator. Production uses the established source.adapt policy, not a new canonical family. Consumption is a boundary role; its existing grammar case is referenced as evidence.

A match is sufficient only within this bounded grammar. Missing information, multiple matches or unmatched facts leave an intention unresolved. Invalid evidence IDs, duplicate facts, conflicting facts, invalid parameter values or forward dependency references make the input invalid. Extra facts are not silently discarded. Resolved means that the local rule and parameter requirements were satisfied; it does not mean the full business behavior is verified.

### Traceability

The output contains matched rule IDs, source fact/BDD clause references, parameter roles and legal grammar-case references. It retains the explicit external cardinality, type-shape view and internal structural patterns. A family with an unspecified strategy is a legitimate partial intention (e.g. Sharing or Coordination). Questions are returned for the missing behavioral decisions.

### Multiple intentions

The array-and-double case has two units: source adaptation followed by per-value projection. The overall description has zero Observable input ports and one output Observable. The engine checks only a simple earlier-unit dependency and a stream-to-stream shape; it does not prove actual TypeScript type compatibility or lifecycle correctness.

### LLM normalization protocol

1. Read the business clauses; identify separate intended operations and their inputs, outputs, triggers and scopes.
2. Separate evidence from assumptions: only assert facts supported by the business requirement or explicitly approved clarifications. Domain function references are symbolic binding names, not executable code. The supplied fixtures contain explicit manually curated interpretations.
3. Preserve exact clause IDs. Distinguish data items from Observable ports, value selection from connection lifetime, and multiple consumers from shared execution.
4. Preserve the dependency order. Do not create an Observable merely because the user has no Observable; it must be part of the requested solution.
5. If a fact is not supported, leave it unknown or absent; do not turn defaults into business decisions. In particular, "latest" is insufficient to identify a strategy.
6. Apply the deterministic grammar to the normalized facts. Report partial results and request missing policy choices. Review every inferred fact with the original business text before realization.
7. Forward the resulting draft to RIM/Knowledge Graph integration; do not present it as a schema-valid RIM 0.1 record or a verified pipeline.

The fact taxonomy and rules are intentionally a proposed first subset; they are not a general semantic grammar for unrestricted English. The reference fixtures establish examples, not completeness or a proof of interpretation. No automatic BDD parsing, LLM integration, actual RxJS execution or code generation occurs here.

## Verification

`node verify.mjs` validates rule references against a pinned subset of the existing grammar and semantic topology, runs the eleven curated cases, checks agreement with four existing RIM strategy/parameter-category records and exercises nine negative/partial cases. Snapshot verification establishes reproducible behavior of the inference rules, not correctness of every manually normalized fact, correctness of all candidate implementations or full runtime conformance.
