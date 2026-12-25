---
slug: client-onboarding-automation
draft: false
title: Automated client onboarding
summary: Onboarding one client took three people and a call of up to two hours. A CSV-driven tool now checks the data, suggests corrections, configures the client and publishes its fields.
proof: One client, three environments, in under five minutes
proofNote: It used to be a call of 1.5 to 2 hours with three people. The new time covers the tool's run, not preparing or correcting the file.
description: How a CSV-driven tool replaced a three-person onboarding call of up to two hours with a checked run that takes under five minutes.
context: Professional work, internal operations tool
role: I designed and built the tool
status: In operational use, with approximately 80 clients set up
---

## The problem

Onboarding one client onto an enterprise platform meant a call of 1.5 to 2 hours with three people.

- A business analyst, who knew the client and had the data.
- A developer, who took the data from the analyst and entered it into the application.
- A tech lead, who checked that every step was followed correctly.

They worked through the same setup for three environments: staging, UAT and production.
In each one, the work had three parts.

1. **Create the client.** The developer ran a GraphQL query by hand, after checking in two applications that the client had access. This took about five minutes per environment.
2. **Enter the configuration.** This meant the fields, their values and their validation rules.
3. **Make it live.** New fields start as drafts. Each one had to be approved, and then published.

A client has around 100 fields, and some have more than 300.
Making them live by hand meant going through that whole list and changing the status of each item.

```diagram
type: compare
caption: Before, a whole call. After, one run of the tool.
sides:
  - title: Before
    items:
      - Business analyst reads out the data
      - Developer types it in
      - Tech lead checks each step
    result: 1.5 to 2 hours for three environments
  - title: After
    items:
      - One CSV file with the client's data
      - The tool checks it and suggests corrections
      - A user approves, and the tool does the setup
    result: A run of under five minutes for the same three
```

## What I built

The user logs in and provides one CSV file with the client's metadata: its fields, values and validation rules.
The tool takes it from there, using Node.js and the platform's GraphQL API.

Here is an invented file for a fictional client.
The checks catch rows 2 and 3 before anything is set up. Row 4 fails later, during setup.

| Row | Field | Value | What the tool reports |
|---|---|---|---|
| 1 | Store type | Physical | Published |
| 2 | Opening date | <mark>31/02/2026</mark> | Stopped: not a real date |
| 3 | Currency | GBP | Suggestion: the client's other stores use EUR |
| 4 | Region | North | Failed: the service timed out |

- **Row 1** has no problems, so it goes live once the user approves the data.
- **Row 2** is wrong. There is no 31 February, so this row cannot complete until the user corrects the date.
- **Row 3** may be right. The user has to review it, and either keep GBP or change it, before the row can complete.
- **Row 4** is correct, but the platform did not respond while the tool was saving it. Nothing in the file needs to change. The user retries that row on its own, and the tool leaves the finished rows alone.

A retry is only for a failure like row 4. It does not skip or hide a validation problem.

This is where each of those rows meets a check.

```diagram
type: flow
caption: The path of a file through the tool, using the invented rows above.
steps:
  - title: Check the file
    text: Is the format right?
  - title: Check the data
    text: Does it follow the rules?
    exit: "Wrong date: correct the file"
  - title: Suggest
    text: Does anything look unusual?
    gate: "Unusual currency: the user reviews it"
  - title: Approve
    gate: The user approves the data
  - title: Set up
    text: Client, fields, values and rules
    exit: "Timed out: retry that row"
  - title: Publish
    text: Fields approved, then live
```

I also wrote the operator documentation, because the people running a tool like this are not always the people who built it.

## Decisions and tradeoffs

### Check in two passes

A broken file and a wrong value are different problems.
Checking the format first means the data messages are about the data, not about a missing column.
The cost is upkeep. When the application's rules change, the tool's checks have to change too.

### Suggest, don't correct

An unusual value is sometimes right.
The tool points it out and leaves the decision to the person who knows the client.

### Use the API that already exists

The tool sits between the user and the platform's own GraphQL API, which was there before it.
It does not write to the database itself.

### Automate the last step too

Loading the data is only part of the job if someone still has to approve and publish hundreds of fields by hand.
The tool carries on until the client's fields are live.

## Results and limitations

- **Before:** three people on a call for 1.5 to 2 hours, for one client across three environments.
- **After:** one file, and a run that I timed at under five minutes for the same three environments.
- The run time does not include preparing the file or correcting problems the tool finds.
- The tool has been used to set up approximately 80 clients.

## What carries over to other businesses

Look for calls where one person reads out data and another types it in.
The knowledge in that call is valuable. The typing is not.
A good tool keeps the first person's judgment and removes the rest.

If your team repeats a setup or data entry process like this, [tell me how it works today](/contact).
