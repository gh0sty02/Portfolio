---
slug: ai-software-factory
draft: false
title: Human-supervised AI software delivery
summary: A coding agent left alone makes decisions nobody agreed to. This workflow splits planning, testing, implementation and review between specialised agents, and a developer approves the key decisions.
proof: A 3 point ticket went from about 2 days to about half a day
proofNote: A 5 point ticket went from about 5 days to between 1.5 and 2 days. The comparison is with the team's usual sizing, not a controlled study.
description: How a 12-person team uses specialised AI agents to plan, test, build and review tickets, with a developer approving each key decision.
context: Professional work, on an enterprise software team
role: I designed and built the workflow
status: In use since July 2026
---

## The problem

The obvious way to use a coding agent is to hand it a ticket and wait.
We saw the same failures again and again when one agent did everything.

- Its context filled up as it worked, and the quality of its decisions dropped.
- It used too many tokens.
- Its code was generic. It ignored patterns and fixes the repository already had.
- It missed edge cases.

## What I built

I built the workflow with GitHub Copilot, and split the job into 18 specialised roles.
They cover coordination and architecture, implementation, testing, review, specialist checks and documentation.
These are role definitions that the workflow calls on when a ticket needs them.
They are not 18 agents running at once.

Between the roles I put approval points.
Agents prepare the work, and a developer decides whether it moves on.

A team of 10 developers and 2 QA engineers has used it on about 600 tickets since July 2026.

## How it works

```diagram
type: flow
caption: Simplified illustration. The real workflow has more roles, and each session ends with a handover note.
steps:
  - title: Requirements
    text: Acceptance criteria
  - title: Design and plan
    text: Scoped to the ticket
    gate: Developer approves or sends back
  - title: Tests
    text: Written before the code
    gate: Developer approves or sends back
  - title: Build
    text: Follows the plan and tests
  - title: Playwright QA
    text: Tried in a browser
  - title: PR review
    text: Two stages
    gate: Developer chooses what to fix
    exit: Fixes go back to build
```

Here is an invented ticket, "Let shop staff export filtered orders as a CSV file".

1. **Requirements.** An agent turns the ticket into acceptance criteria. For the export, that includes an empty result and a customer name with a comma in it.
2. **Design and plan.** Agents read the codebase, work out the design and propose a scoped plan. A developer notices that it adds a new date formatter when the project already has one, and sends it back.
3. **Tests.** The acceptance tests are written before the feature, and a developer approves them. The implementing agent is then instructed not to change them.
4. **Build.** An agent writes code against the approved plan and tests.
5. **Playwright QA.** The finished feature is tested in a browser with Playwright. For the export, that means downloading a filtered list and an empty one.
6. **Pull request review.** The change goes through a two-stage review. Agents report findings, and a developer chooses which ones get fixed.
7. **Handover.** The session ends with a structured note, so the next one can start without rereading everything.

## Decisions and tradeoffs

### Many narrow roles instead of one general agent

Each role gets the context for its own step.
That was my answer to the crowded context and the wasted tokens.
The cost is more handoffs, so each one needs a clear format.

### Approval before code, not only after it

Correcting a plan takes a few sentences.
Correcting a finished feature built on that plan takes much longer.
The cost is a slower start on every ticket.

### Tests the implementing agent is told to leave alone

An agent that can edit its own tests can make a wrong answer pass.
Approving the tests first gives the developer a fixed definition of "done".

### Models matched to roles

Some steps need more reasoning than others, so I chose models by what each role has to do.

- **High-reasoning models** do the planning and research, where a wrong decision affects every later step.
- **Mid-tier models** write the implementation, because the approved plan and tests already define the work.
- **Lightweight models** handle orchestration, which is mostly passing work between roles.

The cost is more to set up and maintain than one model for everything.

## Results and limitations

- A 3 point ticket went from about 2 days to about half a day, which is 75% less time.
- A 5 point ticket went from about 5 days to between 1.5 and 2 days, which is 60 to 70% less.
- The "before" figures are the team's usual sizing for those tickets, not a controlled comparison. I don't claim the same gain for other ticket sizes.
- The output was more robust than what a single agent gave us, and it handled many edge cases the single agent had missed. I have not counted how often.
- It takes time to get used to. Developers move from writing the code to directing and checking it.
- It depends on developers who know the project well. An approval is only as good as the person giving it.

## What I learned

Handoffs matter more than prompts.
What each step receives, what it must produce and who signs it off decide how good the result is.

The developer's knowledge of the codebase is what catches the duplicate date formatter.
The workflow has to ask for that knowledge early, while a correction is still cheap.
