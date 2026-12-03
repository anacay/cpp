---
title: Capacity planning and FinOps
seoTitle: Capacity planning vs FinOps: how they differ, who does what
short: FinOps manages what the bill buys. Capacity planning makes sure there is something to buy, in the right shape, when it's needed. How they differ, where they meet and pull apart, and how to split the work.
description: Capacity planning vs FinOps: FinOps manages the bill and its value; capacity planning secures supply ahead of demand. How they differ and how to split work.
kind: across
order: 24
cadence: all
altitude: envelope, portfolio, unit
levels: practicing, leading, capital
seed: 3, 4, 5.2, 6.3, 9.2, 9.3, 11, 12
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public sources. Discussion: [The Commons](https://github.com/anacay/cpp/discussions/categories/the-commons), tag #cost.*

Capacity planning and FinOps differ in where they start. FinOps starts from the bill and asks whether the spend returns value. Capacity planning starts from demand and supply, and asks whether the right machines, accelerators and power will be there when demand arrives. They meet on forecasts, rates and chargeback, commitments, the unallocated line and the unit cost of AI work.

## The short answer

**FinOps** asks: are we getting value for what we spend? It works from the bill: allocation, forecasts of spend, rates and commitments, waste. The FinOps Foundation calls it "an operational framework and cultural practice which maximizes the business value of technology" (FinOps Foundation, March 2026; sources at the end).

**Capacity planning** asks: will the right supply be there when demand arrives? It works from physical units and lead times: machines, accelerators, power, buildings, and the dates by which each must be ordered ([commit points](concept-commit-points.md)).

The seed paper's cost equation shows where they meet. A team's bill multiplies three numbers: its demand, the resource each unit of demand uses (the *coefficient*), and the price of that resource (the *rate*) (Section 5.2). FinOps lives mostly on the rate and the bill. Capacity planning lives mostly on the coefficient and the supply behind it. Neither can do its job well without the other's number. This practice reads the two as complements, not rivals; see [who does what](/related-work/#cpp-and-finops).

In one line, as this practice reads it [argued]: FinOps optimizes the rate and the bill for capacity that is assumed to exist. Capacity planning decides whether it will exist. When supply is elastic, the first question is enough. When supply is scarce or slow, the second comes first.

## Is capacity planning part of FinOps?

Some FinOps writing treats it as one. The FinOps Framework lists the disciplines FinOps works with, among them IT financial management, IT asset management, service management, platform engineering, and DevOps or SRE. Capacity planning is not on that list. It appears inside the Framework's data center guidance, which says "capacity planning operates on annual or multi-year horizons" and that data center planning is "typically requiring months or years of lead time".

A FinOps Foundation working group goes further: "capacity management should be recognized as a key Allied Persona within Data Center FinOps". Its table makes engineering accountable for capacity planning, with the FinOps practitioner consulted (FinOps Foundation, March 2026).

This practice reads them as two disciplines that share numbers [argued]. FinOps can run without owning a single lead time. Capacity planning can't.

## How they differ

The table compares the two on six points.

| Point | FinOps | Capacity planning |
|---|---|---|
| **Starts from** | The bill | Demand and supply |
| **Main unit** | Dollars, per team or product | Machines, accelerators, megawatts, per place and time |
| **Horizon** | Mostly the budget year; up to the commitment term | Weeks to years; as far ahead as the slowest supply layer |
| **Typical question** | Who spent this, and was it worth it? | Will we have it, and who carries the gap if not? |
| **Failure it fears** | Waste and surprise bills | Running short, or stranded capacity of the wrong shape |
| **Grew up in** | Public cloud | Mainframes, data centers, telecoms, hyperscale fleets |

Both are broader than this table. FinOps now covers data centers [22] and AI [106], not just public cloud. In the 2026 State of FinOps survey of 1,192 respondents, 98% manage AI spend, up from 31% two years earlier, and 48% include data centers, up from 36% (FinOps Foundation, 2026). Capacity planning in public cloud is mostly about commitments and quotas, not buildings (Section 12).

## Where they meet

- **Forecasts.** FinOps forecasts spend [108]; planning forecasts demand in physical units. A spend forecast that ignores a launch declaration is wrong in the same way a capacity plan is ([demand and declarations](concept-demand-and-declarations.md)). FinOps guidance on AI says the dependency plainly: "AI Forecasting accuracy relies upon proper capacity planning by the business across multiple teams" (FinOps Foundation, July 2025).
- **Rates, allocation and chargeback.** FinOps allocates the bill [21, 99]. The rate behind that bill is the service owner's, set with finance, on a versioned rate card (Section 9.2). Planning needs the same split, by caller and driver, to own coefficients. This practice reads the rate as [three prices](concept-three-prices.md).
- **Commitments.** Buying reserved capacity or committed spend is a FinOps lever, and the date it must be bought by is a planning commit point. A discount is not the same as capacity: the cloud providers' own documents say a commitment discount reserves no capacity, and the FinOps Framework says "commitment discounts are not resources" ([buying accelerator capacity](buying-accelerators.md#quota-discount-and-reservation-are-three-different-things)).
- **The unallocated line.** Both sides measure cost that can't be traced to a caller. It needs one named owner. The seed paper gives it to the service owner, with finance keeping score (Section 9.2, mechanism 4; Section 9.3).
- **The unit cost of AI work.** Cost per request or per token is a coefficient times a rate. "The unit economics of inference are non-stationary," as the FinOps Foundation puts it [106]: both numbers move, and someone has to own each one. A budget cap on an agent fleet is a FinOps control and a demand declaration at once ([some demand is a policy](accelerators.md#some-demand-is-a-policy-not-a-forecast)).

## Where they pull apart

**Idle capacity.** FinOps guidance for public cloud often treats unused capacity as waste to remove. Planning sees some of it as a buffer, bought on purpose against a slow supply layer. FinOps's own data center guidance names both risks: "under-utilization risks (stranded capacity) and over-utilization risks (service disruption)". The seed paper's answer has two parts. Name each buffer, price it and give it an owner (Section 6.3, [buffers and reserves](concept-buffers-and-reserves.md)). Then report idle capacity beyond those buffers as its own owned line, the unused line (Section 4). What sits on that line is the waste to chase.

Scarcity sharpens this. When AI capacity is hard to get, holding idle accelerators can be the rational choice, because losing access costs more than paying for unused time. One analyst now argues FinOps "becomes less about reducing costs and more about governing scarcity": deciding who gets limited capacity, when, and for what (Forrester, November 2026).

**Efficiency savings.** When a team cuts its footprint, FinOps books a saving. Planning may want the freed capacity for the next launch. Agree the split before any saving is known (Section 9.3).

**One price for three jobs.** Saying who pays, whether to build and who gets scarce capacity now takes three prices. A single rate does all three badly when supply is short ([three prices](concept-three-prices.md), Section 4).

## How to split the work

One workable split, from the seed paper's owners, offered as a starting point [argued]:

1. **Demand and its drivers:** the product teams, held to a declared, staged forecast ([demand and declarations](concept-demand-and-declarations.md)).
2. **The coefficient:** the service owner, with a version history. Planning checks it; FinOps uses it.
3. **Supply and commit points:** the supply side, which answers each ask with a date or a named gap and keeps the commit-point map with planning. In a cloud-only company, supply is whoever holds the cloud account and its renewal dates. Planning says when a commitment or reservation must be bought; FinOps says how to buy it well.
4. **The rate and the allocation:** the service owner sets the rate with finance, on a versioned rate card. FinOps runs the allocation. Who pays for a miss is agreed with finance before any miss, not after.
5. **The miss:** split into volume, coefficient and rate. Volume goes to the product team, the coefficient to the service owner, and the rate to the service owner with finance. FinOps reports the split; planning keeps the record of each cause.

A mid-sized company may have one person doing all five. The split still helps, because it says which question each number answers ([settings](settings.md)).

## Where we're unsure

1. **Should FinOps and capacity planning be one team** once AI capacity is scarce, or does each need its own owner? No public account of such a merger was found.
2. **Who decides the size of a reservation** when the usage history says one thing and the launch plan says another?
3. **How should a buffer be priced** so FinOps stops reporting it as waste without hiding real waste behind it?

## Where this comes from

Seed paper: Section 3 (what is published), Section 4 (three prices), Section 5.2 (the cost equation), Section 6.3 (buffers), Section 9.2 (the mechanisms and their owners), Section 9.3 (the unallocated line and efficiency), Section 11 (the AI era) and Section 12 (mid-sized companies). References cited by number are in the paper's references. The one-line reading and the split are this guide's [argued]. The sources below are new to this page and were checked in December 2026.

**Sources.**

- FinOps Foundation. "FinOps for Data Center," FinOps Framework technology category, the current text of the seed paper's [22]: https://www.finops.org/framework/technology-categories/data-center/
- FinOps Foundation. "FinOps for Data Center: Applying the FinOps Framework," working group paper, updated 12 March 2026: https://www.finops.org/wg/finops-for-data-center-applying-the-finops-framework/
- FinOps Foundation. "How to Forecast AI Services Costs in Cloud," working group paper, updated 7 July 2025: https://www.finops.org/wg/how-to-forecast-ai-services-costs-in-cloud
- FinOps Foundation. "Intersecting Disciplines" capability, FinOps Framework: https://www.finops.org/framework/capabilities/intersecting-disciplines/
- FinOps Foundation. "Rate Optimization" capability, FinOps Framework: https://www.finops.org/framework/capabilities/rate-optimization/
- FinOps Foundation. State of FinOps 2026: https://data.finops.org/
- Markanastasakis, V. "FinOps Framework 2026: Executive Strategy, Technology Categories, and Converging Disciplines." FinOps Foundation, 19 March 2026: https://www.finops.org/insights/2026-finops-framework/
- Woo, T. "AI capacity scarcity shifts the goals of FinOps." Forrester, 3 November 2026: https://www.forrester.com/blogs/ai-capacity-scarcity-shifts-the-goals-of-finops/
