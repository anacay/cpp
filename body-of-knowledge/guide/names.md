---
title: Other names for this work
seoTitle: Compute, GPU and data center capacity planning: other names for infrastructure capacity planning
short: The same discipline goes by many names: GPU capacity planning, data center capacity planning, space and power planning, fleet planning, capacity engineering. A map from each name to the part of the work it covers.
description: Compute, GPU, data center, space and power, fleet and AI infrastructure capacity planning are names for parts of one discipline. A map from each name to the part of the work it covers.
kind: across
order: 23
cadence: all
altitude: all
levels: all
seed: 1, 3, 9.1
---

*Status: draft, open for argument. A map of names, not a ruling. If your team calls it something else, add it in [The Commons](https://github.com/anacay/cpp/discussions).*

## One discipline, many names

People who do this work rarely share a title. Some sit in infrastructure, some in finance, some in program management, some in site reliability. The work underneath is the same: matching demand for computing infrastructure with supply that takes time to arrive, and agreeing who pays for it.

Each name below usually covers one part of that work. The table says which part, and where the guide covers it ([the map](the-map.md)).

## The names, by layer

| If you call it | It usually covers | Where it sits on the map | Start with |
|---|---|---|---|
| **Data center capacity planning** | Buildings, halls, power and cooling, years ahead | Region and envelope; annual | [Supply layers and lead times](concept-supply-layers-and-lead-times.md) |
| **Space and power planning** | Megawatts and floor space, often for leased or colocated sites | Region; annual | [Buildings at AI density](note-buildings-at-ai-density.md) |
| **GPU capacity planning** | Accelerators: orders, reservations, clusters, and who gets them | Region to unit; all cadences | [GPU and accelerator capacity planning](accelerators.md) |
| **AI infrastructure capacity planning** | The above, plus power and the token as a demand driver | Envelope to unit | [GPU and accelerator capacity planning](accelerators.md) |
| **Compute capacity planning** | Machines and their shapes: cores, memory, storage | Region and portfolio; quarterly and monthly | [Approval and allocation](concept-approval-and-allocation.md) |
| **Fleet planning** | The whole machine population: what to buy, where, and when to retire it | Envelope and region | [The annual plan](stage-annual.md) |
| **Capacity delivery planning** | Getting ordered supply turned up on time | Region; monthly and weekly | [Commit points](concept-commit-points.md) |
| **Infrastructure demand planning** | Forecasts and launch declarations | Portfolio and launch | [Demand and declarations](concept-demand-and-declarations.md) |
| **Capacity engineering** | One service's resource needs per unit of load | Unit | [The coefficient](concept-the-coefficient.md) |
| **Capacity management** | The ongoing process, often in IT service management | Unit to portfolio; monthly and weekly | [The measuring loop](concept-measuring-loop.md) |
| **Resource management** | Quotas and allocation inside the fleet | Unit and portfolio | [Approval and allocation](concept-approval-and-allocation.md) |
| **Cloud cost management, FinOps** | The bill, its allocation and its optimization | Envelope and unit | [Capacity planning and FinOps](finops.md) |

The seed paper names the same spread. Its sources describe "global capacity management" at one operator [2], "capacity engineering" at another [13], and planning as a hierarchy, from long-range capacity down to scheduling [3].

## Same words, different work

Three uses of "capacity planning" are out of scope here.

- **Team or project capacity.** Many tools use the phrase for people's time on a team. This practice covers computing infrastructure, not staffing.
- **Factory capacity.** Manufacturing has its own capacity requirements planning. The math is often shared, and the guide borrows from operations research freely (Section 6.2), but the setting differs.
- **A single server's headroom.** Sizing one machine is a task inside the discipline, not the discipline itself.

## Why the names matter

A name tells you where someone stands on the map. A space and power planner sees years and megawatts. A capacity engineer sees one service and its requests per second. Both are right, and both miss what the other sees. The discipline is the agreement between them: who declares demand, who owns the coefficient, who carries the gap (Section 9.1).

That is why the practice keeps one vocabulary ([the glossary](/glossary/)) and translates into it. Whatever your title, the [start page](/start/) has a door for you.

## Where this comes from

Seed paper: Section 1 (the problem), Section 3 (what is published) and Section 9.1 (the cadence). References cited by number are in the paper's references. The list of names is drawn from public writing on the discipline and is not exhaustive.
