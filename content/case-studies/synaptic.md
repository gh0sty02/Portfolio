---
slug: synaptic
draft: false
title: Synaptic, an AI assistant for programming questions
summary: Search was usually finding the right Stack Overflow post, and ranking was losing it. In my tests, a new ranking model fixed most of those misses.
proof: A right post in the top three for 36 of 40 test questions, up from 22
description: How testing each step of a local-first, multi-agent AI assistant showed that ranking, not search, was losing the right answers.
context: Personal project, in a public repository
role: Creator
status: In development since May 2026
links:
  - label: Source code and decision log
    href: https://github.com/gh0sty02/synaptic
---

## The problem

A language model can answer a programming question fluently and be wrong.
Giving it real posts to work from helps, but only if they are the right posts.
If the search step hands over a Java linked list when you asked about an array, the answer can look well sourced and still miss the question.

Synaptic is a local-first, multi-agent assistant that answers programming questions from about 133,000 Stack Overflow posts.
I built it to find out where such a system fails.

## How it works

```diagram
type: flow
caption: Simplified path of one question that needs the posts.
steps:
  - title: Guardrail
    text: Is the question safe?
    exit: Refused if not, or if the check breaks
  - title: Triage
    text: Posts, conversation or both?
  - title: Search
    text: By meaning and by keyword
  - title: Ranking
    text: Keeps the best three posts
  - title: Answer
    text: Written from those posts
```

1. **Guardrail.** Pattern rules catch known attacks, and a model checks everything else. If that check breaks, the question is refused.
2. **Triage.** A model decides whether the question needs the posts, the earlier conversation, or both.
3. **Search.** A search by meaning, using pgvector, and a keyword search, using BM25, run at the same time. A follow-up such as "how do I do that in Java" is first rewritten to stand on its own.
4. **Ranking.** A separate model, a cross-encoder, scores each question and post pair, and the best three go forward.
5. **Answer.** The model writes the answer, and the text streams to the browser. Each part is checked as it is sent, and a failed check withdraws the answer. The posts it was given are shown as sources.

Each step is an agent with its own instructions and its own share of the data.
They all run on one configured model.

PostgreSQL holds the posts, with pgvector for the search by meaning.
Redis keeps the recent conversation, and PostgreSQL keeps summaries of older ones.
Each type of context has a token limit, so a long chat cannot crowd out the search results.
The backend is Python with FastAPI and LangGraph, and the interface is Next.js.
The language model sits behind one standard endpoint, so a local server such as Ollama can supply it.

## Decisions and tradeoffs

### Replacing the keyword search

My first database version used PostgreSQL full-text search.
On its own it returned nothing for 42 of 50 test questions, because a post had to satisfy the whole query to count as a match.
BM25 scores partial matches, so I moved to it through a PostgreSQL extension and avoided running a second search service.

### Tracing a question through every step

A wrong answer does not say which step caused it.
Langfuse records each step of a question: the route it took, the calls to the model and what each step passed on.

One trace explained a poor answer to a follow-up, "how to do the same in react".
On the route that uses both posts and memory, the search had received those exact words, without the earlier conversation that gave them meaning.
It brought back weakly related posts, and the model used them.
I changed that route to load the conversation first and rewrite the question before searching.
The cost is a slower answer on that route, because those steps no longer run at the same time.

### Finding the step that was failing

Weak posts were reaching the answer, so I first tried raising the minimum ranking score.
At a cutoff of 3.0, 24 of 50 questions got no posts at all.
The score had no fixed meaning across questions, so no single cutoff would work.

My early test questions could not settle it either.
Their source posts had been left out of the database on purpose, so a miss could mean bad search or simply a missing answer.
I switched to questions whose answers are stored, and scored each step separately.
That is what pointed at the ranking model.

### Paying for better ranking

I held back 50 questions for one final run.
40 of them had an answer in the database, and 10 did not.

```diagram
type: bars
caption: Search and ranking only. Answerable questions with a right post, out of 40, in one offline run.
max: 40
bars:
  - label: Found by search
    value: 38
    text: 38 of 40
  - label: In the final three, old ranking model
    value: 22
    text: 22 of 40 (55%)
  - label: In the final three, new ranking model
    value: 36
    text: 36 of 40 (90%)
    strong: true
```

That is an improvement of 35 percentage points in finding the right post.
Search had found a right post for 38 of the 40, so ranking now keeps almost all of them.
For the 10 questions with no answer, the old model correctly returned nothing for 6 and the new one for 5.

The new model takes longer: about 1.2 seconds for a typical question on my laptop's graphics card, and much longer without one.
The smaller model is still available as a setting.

## Scope

- The test covers search and ranking. Grading the written answer is a separate step.
- An AI assistant wrote the test questions and checked the labels, and three more right posts were accepted after the final run.
- It is a single-user tool that can run against a local model. Hosted tracing is a setting you choose.

## What I learned

Build the test that shows which step is failing before tuning anything.
It pointed straight at the ranking model.

I use coding agents on this project, so I also keep a decision log in the repository.
It records each decision, the options I weighed and the results behind it.

## Follow the build

I write about each step in [a series of short posts](/writing#building-synaptic), including the parts that went wrong.
