# RxJS Semantic Grammar (RSG)

### From Business BDD to the Reactive Intention Model

Created by **Hans Schenker with the help of OpenAI ChatGPT (GPT-6.2)**, which contributed the semantic architecture, fact model, inference rules, reference scenarios, ambiguity handling and verification design.

**Version 0.1.0 · RxJS 7.8.2 · M03 of the RxJS Agent endeavour · 7 December 2026**

## Mission

The user describes a business scenario in BDD. The Agent discovers the reactive intentions contained in that scenario. The Semantic Grammar is the bridge between business meaning and the four canonical RxJS vocabularies: Topology, Family, Strategy and Parameterization.

> The user specifies the behavior. The Agent discovers the structure. The Knowledge Graph supplies the solutions.

```mermaid
flowchart TD
  B["Business BDD"] --> N["LLM-assisted or manual semantic normalization"]
  N --> F["Semantic facts + clause trace"]
  F --> G["Semantic Grammar · deterministic inference"]
  G --> R["Reactive Intention Model draft"]
  G --> Q["Unresolved choices / conflicting facts"]
  R --> K["Semantic Topology · Knowledge Graph"]
  K --> C["Topology and Policy Grammar · composition"]
  C --> P["Candidate RxJS pipeline"]
  P --> V["Independent verification"]
```

## Three grammars

| Grammar | Responsibility | Existing foundation |
| --- | --- | --- |
| BDD grammar | Recognize syntactic structure | [rxjs-bdd](https://github.com/hansschenker/rxjs-bdd) |
| Semantic Grammar | Interpret normalized meaning and infer reactive intentions | This project |
| Topology and Policy Grammar | Check legal reactive constructions and composition | [rxjs-topology-policy](https://github.com/hansschenker/rxjs-topology-policy) |

The distinction is essential: syntax alone does not reveal the meaning of unrestricted business prose. RSG v0.1 starts from **manually normalized, traceable semantic facts**, not an automatic English-to-RxJS translator. The semantic rules are declarative and operator-independent; their application is deterministic.

## First Principles

| Vocabulary | Question |
| --- | --- |
| Topology | What is the structure? |
| Family | What is the responsibility? |
| Strategy | What behavior is required? |
| Parameterization | What specializes that behavior? |

The same topology can support several strategies. "Latest" might concern replacing active work, coordinating the latest values, replaying retained history or waiting for quietness. Meaning comes from relationships between inputs, triggers, scopes and actions, not keyword matches.

Production and consumption are API-boundary roles in the canonical atlas. Reuse the existing source policy `source.adapt` and the production/consumption grammar cases instead of silently adding a twelfth Policy Family. A future Creation Family proposal requires reconciliation with [rxjs-vocabulary](https://github.com/hansschenker/rxjs-vocabulary).

## Scope of the first milestone

Start with six introductory intentions and the four Concurrency reference cases from [rxjs-rim](https://github.com/hansschenker/rxjs-rim). Also examine the combined scenario of adapting an array and doubling each number: one BDD scenario can express multiple reactive intentions.

Sharing and combination can be structurally inferred without deciding retention, connection ownership or coordination policy. An ambiguous or unsupported specification must remain unresolved; do not guess an operator.

The output is a RIM **draft**: the existing RIM 0.1 schema supports only the four concurrency reference cases. Generalizing that schema to boundary, partial and multi-intention records is a separate integration task.

## Inspect the first working milestone

| Artifact | Responsibility |
| --- | --- |
| [SEMANTICS.md](SEMANTICS.md) | Fact vocabulary, inference rules and normalization protocol |
| [spec/grammar.json](spec/grammar.json) | Ten machine-readable semantic rules |
| [src/infer.mjs](src/infer.mjs) | Deterministic inference from normalized facts |
| [examples](examples/README.md) | Eleven traceable reference scenarios, including the composed array-and-double case |
| [evidence/pinned.json](evidence/pinned.json) | Existing grammar, Knowledge Graph and RIM evidence with pinned provenance |
| `verify.mjs` | Reference and negative-case checks |

No package installation is required for this prototype:

```sh
node infer.mjs array-and-double
node infer.mjs share
node verify.mjs
```

Nine reference scenarios resolve within the bounded rules; sharing and combination remain deliberately partial. Four RIM comparisons check strategy and parameter-category agreement. Nine negative/partial fixtures exercise uncertainty, conflict and validation. The engine interprets manually supplied facts; it is not yet a Business BDD parser or a workflow compiler.

## Development principle

M02 remains an evolving prototype. M03 applies and challenges the existing knowledge. Develop small reference cases, make each inference traceable, and verify the rule application before automating normalization or pipeline construction.

## Contributors

- **Hans Schenker** — original Agent idea, First Principles thinking, RxJS architecture, business scenarios and iterative direction.
- **OpenAI ChatGPT (GPT-6.2)** — AI-assisted semantic grammar design, normalized fact representation, inference and ambiguity rules, reference cases, documentation and verification.

Project-level attribution records the collaboration; it does not imply that ChatGPT has a GitHub account.

---

**The Vocabulary defines what we can express.  
The Semantic Grammar defines how we recognize it.  
The Composition Grammar defines how we construct it.**
