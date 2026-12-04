---
title: Approval and allocation
seoTitle: Approval and allocation in infrastructure capacity planning
short: Approving an ask in a common unit prices it but doesn't deliver machines of the right shape, in the right place, on time, so the gap needs an owner and a ledger.
description: Approving an ask prices it but doesn't deliver machines of the right shape, in the right place, on time. The gap needs an owner and a ledger.
kind: concept
order: 34
cadence: quarterly, monthly, weekly
altitude: region, portfolio, unit
levels: learning, practicing, leading, supply
seed: 1, 3, 5.4, 6, 6.1, 6.2, 6.4, 6.7, 7, 8, 9.1, 9.2
---

## The idea

The seed paper's second claim: **approval is not allocation** [argued]. Allocation here means placing demand on physical machines. A common unit lets unlike asks be compared and approved, but it doesn't source them.

Demand then passes seven steps: declared, approved, allocated, delivered, live, adopted, productive. Each has its own owner, and each can leak. Hixson and Guliani's lead-time table runs a similar line to "Ready to serve" [6]. The seven steps add adoption and productive use after capacity is live.

![Seven-step funnel from Declared to Productive, with a named leak and owner at each gap.](../seed/figures/A3.svg)

*From the seed paper, Figure 15.* The steps after approval are where ownership most easily goes unassigned.

**A common unit prices; it doesn't clear.** Approved units must still become a CPU-to-memory ratio, storage and access rate, and a placement within latency limits [1]. They must also become hardware that exists in time.

**The unit's weights decide which asks look cheap.** A cost-weighted unit under-prices asks heavy on whatever is scarce. If memory binds and only standard machines exist, extra memory drags along cores nobody uses: stranded capacity. Microsoft's Pond paper measures the mirror case: "up to 25% of DRAM becomes stranded" as cores are allocated [57].

**Not every gap is a failure.** Three cases:

- *Capped issue* limits approval to sourceable supply.
- *Designed over-issue* sells entitlements beyond supply under a stated firmness class, as Borg does for low priorities [17].
- The *undesigned gap* is an approval treated as firm that supply can't meet.

Until supply answers with a dated commit or a named gap, label an approval *uncommitted*.

The gap isn't new. Auxon reports requirements it could not satisfy [1]. The 2026 SRE chapter says capacity must reach "the right consumer, in the right location, at the right time" [7]. The seed paper adds an owner and a ledger.

### Forecast, plan, approval and allocation

Four words get used as if they meant the same thing. They are four records, each with its own owner. The parts are the seed paper's; putting them side by side, and the owner of the plan, are this guide's [argued].

| Word | What it is | Who owns it | Seed paper |
|---|---|---|---|
| **Forecast** | What demand is expected to be, unconstrained: a driver forecast for steady growth, plus declarations for step changes | The team that causes the demand | Section 5.4; mechanisms 1 and 12 |
| **Plan** | The forecast fitted to supply's real limits and to the envelope: what gets bought, by when, with which buffers. The 2026 SRE chapter calls it the "capacity plan of record" [7]. Not the same as supply's own plan of record, its dated commits (mechanism 11) | Planning, with supply and finance [argued] | Sections 3, 6.2, 8 and 9.1 |
| **Approval** | The forum's yes to an ask, in a common unit, above the cut line | The forum | Section 6.1; mechanism 10 |
| **Allocation** | Approved demand placed on physical machines of the right shape, in the right place, on time | Each step's performer owns its entry; planning carries the gap | Section 6.1; mechanism 5 |

Each can be right while the next is wrong. A forecast can land within a few percent while the plan is short. An approval can be granted when no machines exist. Machines can be allocated while nothing runs on them.

Capacity has states too. On the fulfillment ledger, an approved ask moves through net, committed, allocated, delivered, live and adopted (mechanism 5). A building or a contract moves through planned, contracted, under construction, delivered and live (Section 6.7). Name the state whenever you report a number: "500 accelerators" means something different at each one.

## Where it shows up on the map

- **Quarterly**, portfolio row: asks are approved in a common unit, with shapes asked for. See [the quarterly stage](stage-quarterly.md).
- **Monthly**, portfolio and region rows: the fulfillment ledger; machines arrive and turn up; netting runs. See [the monthly stage](stage-monthly.md).
- **Weekly**, region and unit rows: shortages, bridges, brokered trades. See [the weekly stage](stage-weekly.md).
- **For accelerators**, the gap is wider: capacity claimed is not capacity busy. See [GPU and accelerator capacity planning](accelerators.md#why-gpu-capacity-feels-different).

## How to use it

**Keep a fulfillment ledger** (mechanism 5). Per ask, track approved (gross), net, committed, allocated, delivered, live and adopted, with the firmness class. Planning carries the gap; each step's performer owns its entry.

**Net with care.** Netting sits between approved and allocated on the ledger. Subtract on hand, on order and due back from reclaim; add back what retires that current load depends on. Every one of those is a forecast, so give each a date and an owner. A draw on a [stocked pool](/glossary/#term-stocked-pool (Supply held ready for draws)) leaves a replenishment owed. A reclaim that doesn't happen looks like a supply failure. Many undesigned gaps are born in this netting [argued].

**Re-shape before you cut.** It's nearly free before the order and costly after. In the SRE chapter's Meet case, doubling CPU and memory per instance halved the instance count [7].

**Bridge, then charge the premium to its cause.** When approved demand can't be sourced in time, you bridge. The levers, fastest first, are re-pegging a slipped launch's supply, reclaiming idle capacity, shifting demand and reallocating between tenants. Slower ones are deferring a decommission and third-party capacity. These speeds are the seed paper's judgment, not sourced figures. A bridge works only if arranged before you need it. Charge each premium to its cause, such as a late ask or a forecast miss. Spread across everyone, it teaches that late asks are free.

**Clear by brokering.** Matching a holder with a team that needs the same shape, place and time is Jevons's "double coincidence" [89]. Markets automate it for fungible, short-horizon resources [16, 18]. Elsewhere it runs on knowing who holds what [argued].

In the running example, the [forum](/glossary/#term-forum (The standing arbitration forum that ranks and decides)) approved Product A at 4 NMU because the intake asked only about CPU. An [NMU](/glossary/#term-nmu-normalized-machine-unit) is the example's normalized machine unit: one standard machine. The data A stores needs memory, and the cheapest fit is 4.8 NMU (illustrative). The 0.8 NMU gap goes on the ledger with a named owner.

![Machine diagrams: four standard machines lack memory; eight strand half their cores; two standard plus two high-memory fit at 4.8 NMU.](../seed/figures/D4.svg)

*From the seed paper, Figure 30.* The cheapest fit, and the gap. Illustrative.

## What goes wrong

- Approval treated as delivery; the team learns of the gap at launch.
- A reclaim or decommission in the netting doesn't happen, and looks like a supply failure.
- Delivered-but-not-live backlogs age quietly at [turn-up](/glossary/#term-turn-up (Bringing delivered machines into service)).
- Bridge premiums spread across everyone, so late asks look free.

## Where this comes from

Seed paper, Sections 1, 3, 5.4, 6, 6.1, 6.2, 6.4, 6.7, 7, 8, 9.1 and 9.2 (mechanisms 1, 5, 10, 11 and 12). The lead-time line is Hixson and Guliani's [6]. Placement limits and unsatisfied requirements come from Auxon [1]. Pooled quota, the Meet case, the right-consumer framing and the capacity plan of record come from the 2026 SRE chapter [7]. Also cited: [16–18, 57, 89]. See also [the commit-point method](concept-commit-points.md) and [buffers and reserves](concept-buffers-and-reserves.md).

Term pages, with an invented example and what each term is not: [bridge](/glossary/bridge/), [firmness](/glossary/firmness/).
