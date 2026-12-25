---
slug: enterprise-data-platform
draft: false
title: Safe publishing for shared enterprise data
summary: Several applications read the same data, so one careless edit travels a long way. Edits now stay in checked drafts until someone publishes them, with a history of every version.
description: Versioned drafts, validation, audited publishing and reliable conflict detection on a platform that three applications depend on.
context: Professional work, as part of a larger engineering team
role: I built core features across the React interface and the NestJS API
status: Implemented, on an existing platform
---

## The problem

I built core features of an enterprise data platform that acts as the source of truth for client and media-plan data consumed by three applications, including a media-planning product serving approximately 450 clients.

One shared source is useful, because a definition only has to be right in one place.
It also means a mistake in that one place reaches all three.

So editing could not work like a normal form, where pressing Save changes the live record.
People needed room to make unfinished changes, a check before release, and a record of what had changed.

## What I built

- **Versioned drafts and audited publishing.** Edits stay in a draft until someone publishes them, and publishing leaves an audit trail. Consuming applications read the published version.
- **Validation.** Rules run before a draft can be published, including rules that apply only when another field has a certain value.
- **Version and change history.** The platform keeps earlier versions and records where changes came from.
- **CSV import.** Larger sets of definitions can come in from a structured file.

A larger team built the platform as a whole. These are the core features I worked on.
The stack is React, NestJS, GraphQL, MongoDB and Azure, with commands and queries separated (CQRS).

## How it works

```diagram
type: flow
caption: Simplified illustration.
steps:
  - title: Draft
    text: Unfinished edits stay here
  - title: Validation
    text: Rules run on the whole draft
    exit: "Problems found: back to draft"
  - title: Publish
    text: Becomes a new version
    gate: A person publishes
  - title: Applications
    text: Three applications read the published version
```

Here is an invented example.
A fictional retailer keeps one shared definition of a store, and three applications read it: the store finder on its website, a delivery planner and a reporting tool.

Drivers keep arriving at shops that are closed, because some stores have no opening hours on record.

1. **Draft.** An editor opens a draft and adds a rule: a physical store must have opening hours. The live version, version 7, does not change.
2. **Validation.** The rule runs on every store in the draft, and one of them fails.

| Store | Type | Opening hours | Result |
|---|---|---|---|
| Leeds | Physical | 09:00 to 18:00 | Passes |
| York | Physical | <mark>Missing</mark> | Stopped: a physical store needs opening hours |
| Web shop | Online | None | Passes: the rule is only for physical stores |

3. **Still safe.** The draft cannot be published yet. All three applications keep reading version 7, so nobody sees a half-finished change.
4. **Publish.** The editor adds the hours for York and publishes version 8. All three applications now read the same hours.
5. **History.** Version 7 stays on record, so anyone can see what changed.

## Decisions and tradeoffs

### Detecting conflicting edits

Suppose two people open version 7 of the same record.
One saves. The other, still looking at the old version, saves a minute later.
Without a check, the second save silently removes the first.

The usual fix is optimistic concurrency.
Each save says which version it started from, and the server rejects it if the record has moved on.
Nobody is locked out while someone else is editing, but the person who saves second has to resolve the conflict.

```diagram
type: sequence
caption: Simplified illustration. Both editors start from version 7.
actors:
  - Editor A
  - Server
  - Editor B
events:
  - actor: Editor A
    text: Saves, based on version 7
  - actor: Server
    text: Accepts it and creates version 8
  - actor: Editor B
    text: Also saves, based on version 7
  - actor: Server
    text: Rejects it, because the record is now version 8
    blocked: true
  - actor: Editor B
    text: Reviews the change and saves again, based on version 8
```

The platform had this check, but it was not reliable.
The version travels in a request header, and the headers the frontend sent did not match what the backend parsed.
Each side can look correct when you read it alone, which makes this kind of fault easy to miss.
I aligned the frontend request headers with the backend parsing and updated the tests on both sides, which made conflict detection reliable.

### Handling pasted data

Pasting a block of cells can start many lookups at once, and the answers may return in any order.
An older answer must not replace a value the user has since changed.
I worked on guards that keep late responses from overwriting newer edits.

### Accepting slower publishing

Drafts and validation add steps between an edit and its effect.
For data that three applications depend on, I think that is the right trade.

## Results and limitations

- On the path I repaired, conflicting saves are detected reliably, with updated tests on both the frontend and the backend.
- Changes pass validation before consuming applications can read them.
- These safeguards cover the paths I worked on.

## What I learned

The concurrency fault sat between two pieces of code, not inside either one.
The contract between an interface and its API deserves tests of its own.
