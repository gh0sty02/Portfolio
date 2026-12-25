---
slug: synaptic
draft: false
description: How Synaptic, a local-first multi-agent assistant, searches, reranks and traces its answers to programming questions.
context: Personal project
role: Creator
status: In active development, with no public demo
links:
  - label: Source code and decision log
    href: https://github.com/gh0sty02/synaptic
---

## The problem

A language model on its own will answer confidently without evidence, and it forgets you when the session ends.
Synaptic looks for answers people have already accepted, shows the model that evidence, and stores what matters from the conversation.

## How it works

```diagram
type: flow
caption: Simplified path of one question.
steps:
  - title: Guard
  - title: Triage
  - title: Search
  - title: Rerank
  - title: Answer
  - title: Trace
```

1. **Guard.** A classifier checks the question before any agent sees it. If the check fails, the request stops.
2. **Triage.** A routing agent decides whether the question needs search, memory, or both.
3. **Search.** Vector search and BM25 keyword search each return candidates from the knowledge base.
4. **Rerank.** A separate model reads each candidate against the question and keeps the strongest.
5. **Answer.** The model writes from that evidence and streams its answer back to the page.
6. **Trace.** Every step is recorded, so a poor answer can be followed back to its cause.

## Decisions

### Search twice, then choose

Vector search finds passages that mean the same thing.
Keyword search catches exact terms such as error names.
Synaptic merges both sets and lets a reranker decide.

```note
BM25 is a long-established way to score keyword matches.
```

### One model, several roles

The agents share one model endpoint and differ in instructions and tool access.
Changing the model is a configuration change.

### Index answers, not questions

Each document holds the title, the question, and its accepted or best answer, so a match always carries something useful.

## What is unfinished

You cannot yet list or resume past conversations.
The interface for it exists, but it still reads sample data.

## Follow the build

I write about each step in [a series of short posts](/writing#building-synaptic), including the parts that went wrong.
