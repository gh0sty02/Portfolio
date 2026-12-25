---
slug: rag-budget-forecasting
draft: false
title: Evidence-backed budget recommendations
summary: Planners need to know where a suggested budget comes from. This tool finds comparable past plans and explains each suggestion with its sources.
description: How a live, client-facing RAG system keeps budget figures separate from AI-written explanation, and backs each suggestion with past plans.
context: Professional work, on a client-facing system
role: I architected and implemented the retrieval and explanation components
status: Live, with real users
---

## The problem

A language model can produce a budget that sounds sensible with nothing behind it.
In most writing tasks that is an annoyance.
In planning, someone may commit money because of it.

A useful suggestion has to answer two questions.
Where did this number come from, and which past plans support it?

## How it works

I architected and implemented the retrieval and explanation components of this client-facing RAG budget forecasting system.
The analytics model that supplies the figures already existed.

```diagram
type: lanes
caption: Simplified illustration. The language model explains the figure and does not produce it.
lanes:
  - title: Where the figure comes from
    items:
      - In-house analytics model
      - Metrics for the plan
      - Suggested figure
  - title: Where the explanation comes from
    items:
      - The client's media plans, briefs, KPIs and analytics
      - Semantic and keyword search
      - Reasoning with sources, written by a language model
end:
  - Recommendation with its evidence
  - Planner decides
```

1. **Find the evidence.** The tool searches the client's historical media plans, briefs, KPIs and analytics. Hybrid retrieval combines semantic search, which works by meaning, with keyword search, which matters for exact terms such as channel names and dates.
2. **Get the figures.** The analytics model supplies the metrics, and the suggested budget comes from those.
3. **Explain the suggestion.** A language model writes the reasoning behind the figure and cites the sources it used.
4. **Leave the decision to the planner.** The output is a recommendation with its evidence attached, and the planner makes the final decision.

It is built with LangGraph and pgvector.

## Decisions and tradeoffs

### The language model does not make up the number

The figures come from the analytics model.
The language model's job is to explain them and point to the evidence.
The cost is a dependency. If those metrics are wrong, a well-written explanation will not fix them.

### Check the data before building

I started with whether the historical plans were complete and consistent enough to use.
Good retrieval over poor records still gives a poor recommendation.

### Keep each client's data apart

Past plans are sensitive.
Retrieval is scoped to one client in the data layer, so the separation does not depend on an instruction in a prompt.
The feature is also enabled per client, and only for approved ones.

## An example

This campaign, its plans and all the figures are invented.
A planner needs a search budget for a four-week spring campaign that sells garden furniture online.
The tool finds three past plans to compare.

| Plan | Goal | Season | Length | Search budget |
|---|---|---|---|---|
| **New campaign** | Online sales | Spring | 4 weeks | To be decided |
| Plan A | Store visits | Spring | 4 weeks | 36,000 |
| **Plan B** | Online sales | Spring | 4 weeks | 40,000 |
| Plan C | Online sales | Winter | 6 weeks | 45,000 |

The planner then sees a suggestion like this.

> **Suggested search budget: 41,000**
>
> **Where the figure comes from:** the analytics model's metrics for this kind of campaign.
>
> **Closest match:** Plan B. It had the same goal, the same season and the same length, and its budget was 40,000.
>
> **Weaker matches:** Plan A ran in the same season but aimed for store visits. Plan C had the same goal, but it ran in winter and for two weeks longer.
>
> **Sources:** Plan A, Plan B, Plan C

The planner can check that reasoning instead of trusting a number.
If the new campaign is extended to six weeks, for example, Plan B is no longer such a close match, and the planner can see why.

## Results and limitations

- The tool is live, and each suggestion arrives with the evidence behind it.
- I evaluated it on labelled historical data, to check that each explanation was grounded in the past plans it retrieved.
- Sources show where an explanation came from. They do not prove that the budget is the right one.
- The approach depends on having enough comparable history. A new kind of campaign may have none.
