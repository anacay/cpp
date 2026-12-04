---
title: Supply layers and lead times
seoTitle: Supply layers and lead times in infrastructure planning
short: Supply comes in layers, each with its own lead time and contract terms, and the slow ones must be bought long before demand firms up.
kind: concept
order: 31
cadence: annual, quarterly, monthly, weekly
altitude: envelope, region
levels: practicing, leading, supply
seed: 6.2, 6.4, 6.7, 8.2, 9.2, Appendix B
---

## The idea

What arrives next quarter was ordered long ago. How long ago depends on the layer. Hixson and Guliani give the span: order time "could be five years if you erect your own buildings," and "10 minutes" for a small cloud service with good automation [6].

| Layer | Lead time | Public record |
|---|---|---|
| Land, shell, utility power, large electrical gear | Years | "planned years in advance" [8]; grid connections and large transformers take years [60–62] |
| Long-haul network | Months to years | "months or even years to deliver" [63] |
| Machines and parts | Quarters | "over 6 months for some components" [8]; one accelerator vendor, "more than 12 months" in its own supply [64] |
| Turn-up | Weeks per job; months to staff | No published value |

A large new power load waits in the utility's own process, and little is published on how long [65].

![Three trucks on a highway, each carrying one supply layer to a building marked launch, with a ladder of lead times below.](../seed/figures/B2.svg)

*From the seed paper, Figure 16.* Supply is already on the highway; the slower the layer, the longer ago it had to leave.

**Usual and cautious lead times.** Late arrivals are common and early ones rare [argued]. So plan on a [cautious lead time](/glossary/#term-usual-and-cautious-lead-time (The lead time in the slow case)), near the slow end of what you've seen. For example, if machines usually take one quarter but one order in five takes two, plan on two.

**Layers stack.** The hall comes before the machines, the machines before turn-up. So a layer's [need date](/glossary/#term-need-date (When a supply layer must be ready for the next one to start)) is the next layer's start, not launch day. Microsoft's chief executive described the failure: "I don't have warm shells to plug into" [66].

**Turn-up is a rate, not an order.** Crews, dock space and test positions set it, like a checkout line. A slipped batch queues behind the next one, so a slip often shows up twice [argued].

**Contracts.** Supply is bought through prepayments, take-or-pay commitments, non-cancelable orders and long power agreements. Once its cancel window closes, a contract's forecast becomes a liability. Give each one a register entry with its liability schedule, cancel window and owner. Operators name the risk: long commitments behind shorter customer contracts [68, 69].

A cancel window is rarely one date. What you owe usually rises in steps toward delivery. No published terms of that kind were found. Because the most common timing miss is a slip, the right to push a delivery out is often worth more than the right to cancel [argued].

**Options and postponement.** An option is a small payment now for the right to buy later. Keep supply generic until the decision that says which shape [73]. Meta describes staging data center sites so it can "spring up capacity quickly," and partnerships that give "option value for future compute needs" [74]. Quantity-flexibility contracts let an order move less as delivery nears [70, 71].

**Supply has step changes too.** New sites, hardware generations, rationed parts and decommissions all move in steps. Supply firms up in its own stages: planned, contracted, under construction, delivered, live [68, 92]. Decommission is negative supply [2]. Score supply promises like demand [declarations](/glossary/#term-declaration (A team’s statement of a step change in demand, by stage)).

## Where it shows up on the map

Each layer's [commit point](/glossary/#term-commit-point (The need date minus the cautious lead time)) lands in the cadence its lead time forces. The table is the one on [the map](the-map.md); timings vary by operator and market:

| Supply layer | Typical commit point | Lands in | The declaration is usually |
|---|---|---|---|
| Land, power, building shell | One to several years ahead | Annual | Intent, or none |
| Long-haul network; large contracts | Several quarters | Annual or quarterly | Intent to Dated |
| Machines and parts | One to three quarters | Quarterly | Dated |
| Machines from a stocked pool | Weeks; at configuration in the worked example | Monthly | Configured |
| Turn-up and allocation | Weeks per job; the rate is staffed months ahead | Monthly | Configured |
| Job placement and admission | Minutes to days | Weekly | Live |

The stage pages say what lands in each: [annual](stage-annual.md), [quarterly](stage-quarterly.md), [monthly](stage-monthly.md) and [weekly](stage-weekly.md). After launch, supply promises are scored against actuals ([post-launch](stage-post-launch.md)).

## How to use it

- List every layer a launch touches, with usual and cautious lead times. Use Appendix B of the seed paper as a sanity check, not as your number.
- Work back from the ready-for-service date: each need date is the next layer's start.
- Register every contract with its liability schedule, cancel window and owner.
- Send a vendor the base and hold the high as options. Padding at three layers of 10% each compounds to about 1.33 times real demand (illustrative), the "rationing game" [67].
- Check supply for shared drivers: four sites waiting on one transformer supplier slip together.

In the running example, high-memory machines take two quarters and standard machines come from a stocked pool in weeks (illustrative). The two need different commit points inside one launch. See [commit points](concept-commit-points.md).

### From delivered to live

Delivered isn't live. Between them sits turn-up: everything that turns a machine on the dock into capacity that can run work. The seed paper found no published turn-up duration (Section 6.2). On the fulfillment ledger, supply owns *delivered* and the site team owns *live* (mechanism 5).

Turn-up is several steps, not one. One cloud provider describes its own: parts are received by "unboxing it, adding an asset tag, and scanning it into our system"; then the rack is built: the team must "install, power, and cable everything in the rack". After that come inventory, firmware, software and settings, and "Running validation tests", before the server "becomes available for use in production" (IBM, 2025, a provider's account).

Treat the path from site to service as a series of gates, each with a written pass test [argued]:

| Gate | Passes when |
|---|---|
| Site ready | Power, cooling and network are in place at the positions the racks will use |
| Received | The machines are on the dock, tagged and counted against the order. On the ledger, this is *delivered* |
| Built | Racked, powered and cabled to the build guide |
| Configured | Registered in inventory, with firmware, software and settings applied |
| Accepted | Each machine, then the network between them, then a real job, passes its tests |
| Live | In service, and the scheduler can place work on it |

Each gate after the first is a queue with its own rate: crews, dock space and test positions set it, as for turn-up as a whole. So count machines at each gate every week. A backlog that ages at one gate shows where turn-up is stuck, long before launch day [argued].

Acceptance is where a delivery shows what it really is. One provider tests new accelerator clusters "hierarchically", because clusters "often contain misassembled, misconfigured, or dead-on-arrival (DoA) components" (Together AI, 2024, a provider's account). Capacity can also go live in phases, with basic compute early and more risk of shortfalls in the meantime (Section 6.7) [7].

Count capacity as available only once it is live. Record a failed acceptance as a supply slip, with a date and an owner. And write down what "healthy" means before the first delivery arrives, not after [argued]. For accelerators, the failure slice of [goodput](accelerators.md#a-busy-chip-isnt-a-productive-one) starts here.

## What goes wrong

- Planning on the usual lead time, then expediting in a bad year.
- Ordering the fast layer before the slow one it waits on.
- Liabilities discovered at quarter close.
- Taking supply promises at face value while discounting demand intents: half an outside view.
- A slipped decommission stalling an on-time delivery.
- Delivered capacity counted as available while it is still failing its tests.
- A turn-up backlog nobody counts by gate, found only when a launch needs the machines.

## Where this comes from

Seed paper, Sections 6.2, 6.4 and 6.7, step 1 of Section 8.2, and Appendix B. Order times and planning horizon from Hixson and Guliani [6]. Public lead times from [8, 60–64]; the power wait from [65]. Contracts and the mismatch risk from [68, 69]. Staging sites and option value from Meta [74]. Postponement from Feitzinger and Lee [73]; quantity flexibility from Tsay [70, 71]. Supply stages from [68, 92]; decommission as negative supply from Flux [2]. The gates from delivered to live are this guide's [argued]. The steps of turn-up are described in Grossbart, Z. "How servers become part of the Cloud." IBM Developer, 13 April 2025 (a provider's account): https://developer.ibm.com/articles/awb-servers-become-part-of-cloud/ . Acceptance testing is described in Lucchese, R., Birkner, N., Hagai, Y., & Adams, V. "A practitioner's guide to testing and running large GPU clusters for training generative AI models." Together AI, 13 August 2024 (a provider's account): https://together.ai/blog/a-practitioners-guide-to-testing-and-running-large-gpu-clusters-for-training-generative-ai-models

Term pages, with an invented example and what each term is not: [supply layer](/glossary/supply-layer/), [lead time](/glossary/lead-time/), [firmness](/glossary/firmness/).
