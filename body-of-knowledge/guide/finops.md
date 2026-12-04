---
title: Capacity planning and FinOps
seoTitle: Capacity planning vs FinOps: how they differ, who does what
short: FinOps manages what the bill buys. Capacity planning makes sure there is something to buy, in the right shape, when it's needed. How they differ, one overrun read both ways, how their measures translate, and how to split the work.
description: Capacity planning vs FinOps: FinOps manages the bill and its value; capacity planning secures supply ahead of demand. How they differ and how to split work.
kind: across
order: 24
cadence: all
altitude: envelope, portfolio, unit
levels: practicing, leading, capital
seed: 3, 4, 5.2, 6.3, 7, 9.2, 9.3, 11, 12
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public sources. Discussion: [The Commons](https://github.com/anacay/cpp/discussions/categories/the-commons), tag #cost.*

Capacity planning and FinOps differ in where they start. FinOps starts from the bill and asks whether the spend returns value. Capacity planning starts from demand and supply, and asks whether the right machines, accelerators and power will be there when demand arrives. They meet on forecasts, rates and chargeback, commitments, the unallocated line and the unit cost of AI work. When a bill misses, FinOps sees that it missed; planning can say which of three numbers moved it, and who owns each.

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

Both are broader than this table. FinOps now covers data centers [22] and AI [106], not just public cloud. In the 2026 State of FinOps survey of 1,192 respondents, 98% manage AI spend, up from 31% two years earlier, and 48% include data centers, up from 36% a year earlier (FinOps Foundation, 2026). Capacity planning in public cloud is mostly about commitments and quotas, not buildings (Sections 6.1 and 12).

## Where they meet

- **Forecasts.** FinOps forecasts spend [108]; planning forecasts demand in physical units. A spend forecast that ignores a launch declaration is wrong in the same way a capacity plan is ([demand and declarations](concept-demand-and-declarations.md)). FinOps guidance on AI says the dependency plainly: "AI Forecasting accuracy relies upon proper capacity planning by the business across multiple teams" (FinOps Foundation, July 2025).
- **Rates, allocation and chargeback.** FinOps allocates the bill [21, 99]. The rate behind that bill is the service owner's, set with finance, on a versioned rate card (Section 9.2). Planning needs the same split, by caller and driver, to own coefficients. This practice reads the rate as [three prices](concept-three-prices.md).
- **Commitments.** Buying reserved capacity or committed spend is a FinOps lever, and the date it must be bought by is a planning commit point. The FinOps Framework already asks for planning's input: "Analysis for making commitment purchases is supplemented with planned infrastructure and/or resource capacity changes". A discount is not the same as capacity: the cloud providers' own documents say a commitment discount reserves no capacity, and the FinOps Framework says "commitment discounts are not resources" ([buying accelerator capacity](buying-accelerators.md#quota-discount-and-reservation-are-three-different-things)).
- **The unallocated line.** Both sides measure cost that can't be traced to a caller. It needs one named owner. The seed paper gives it to the service owner, with finance keeping score (Section 9.2, mechanism 4; Section 9.3).
- **The unit cost of AI work.** Cost per request or per token is a coefficient times a rate. "The unit economics of inference are non-stationary," as the FinOps Foundation puts it [106]: both numbers move, and someone has to own each one. A budget cap on an agent fleet is a FinOps control and a demand declaration at once ([some demand is a policy](accelerators.md#some-demand-is-a-policy-not-a-forecast)).

## The same overrun, read two ways

The seed paper's invented year-end review shows why each side needs the other's numbers (Section 7). A team forecast 500,000 requests per second and landed at 480,000, within 4%. Its bill came in at $683,280 against a plan of $525,600, 30% over. The numbers are illustrative.

FinOps tracks forecast accuracy twice: once for spend and once for usage (FinOps Foundation, Forecasting capability). Here the two disagree. The usage forecast looks good; the spend forecast looks bad. Neither says who moved the bill.

The seed paper splits the miss into its three terms, each with its owner (Section 5.2):

| Term | Moved the bill by | Owned by | Why it moved |
|---|---|---|---|
| Volume | −$21,024 | The product team | Demand came in 4% under forecast. |
| Coefficient | +$126,144 | The shared service | A release raised CPU per call. |
| Rate | +$52,560 | The service owner, with finance | Power was re-priced. |
| **Total** | **+$157,680** | | |

The two terms the team didn't own add up to more than the whole overrun. So a FinOps variance report and the planner's split are two halves of one analysis. The report says the bill missed. The split says who moved it, and each fix goes to that owner. Who pays is a separate rule, agreed before any miss (Section 7).

## Translating their numbers

The two sides often measure the same thing under different names. One translation, this guide's [argued]:

| FinOps measure | What it tracks | What planning brings to it |
|---|---|---|
| Forecast accuracy, for spend and for usage | Forecast against actual, by period | The split of a miss into volume, coefficient and rate; launch declarations for driver-based forecasts |
| Unit cost, such as cost per API call or per token | Spend per unit of value | The coefficient and its versions: unit cost is the coefficient times the rate |
| Commitment utilization and commitment discount waste | How much of a commitment gets used | The migrations, retirements and hardware generations that will leave a commitment unused |
| Effective savings rate | The discount won against on-demand prices | Whether the capacity will be there at all: a discount is not a reservation |
| Unallocated cost | Spend not traced to an owner | The unallocated line, and its owner |
| Idle capacity | Spend on capacity nobody used | Named, priced buffers, and the unused line that holds what is idle |

One FinOps test shows the dependency plainly. The Framework suggests buying commitments with "a break-even within 9 months", and comparing options "against validated demand before purchase" (FinOps Foundation, Rate Optimization capability). A commitment only reaches break-even if the workload runs that long. The planner holds the dates that say whether it will: launches, migrations, retirements and the next hardware generation.

## Where they pull apart

**Idle capacity.** FinOps guidance for public cloud often treats unused capacity as waste to remove. Planning sees some of it as a buffer, bought on purpose against a slow supply layer. FinOps's own data center guidance names both risks: "under-utilization risks (stranded capacity) and over-utilization risks (service disruption)". The seed paper's answer has two parts. Name each buffer, price it and give it an owner (Section 6.3, [buffers and reserves](concept-buffers-and-reserves.md)). Then set the rate on practical capacity, which is already net of redundancy, maintenance reserve and queueing headroom, and report the idle remainder as its own owned line, the unused line (Section 4). That line still holds the other named buffers, such as launch reserves. What sits on it above those buffers is the waste to chase (Section 11).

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

The two sides also hand each other numbers on a calendar. One version [argued]:

| When | Planning hands FinOps | FinOps hands planning |
|---|---|---|
| Each year | The envelope, and the commit points for the slow layers | The budget, and the commitments coming up for renewal |
| Each quarter | Launch declarations, at their stage | Commitment purchase windows, and spend against forecast |
| Each month | New versions of the coefficient, and why they changed | The bill split by caller, and the unallocated line |
| After a miss | The split by volume, coefficient and rate | The variance, as reported |

*An invented example of one quarterly handover.* Planning tells FinOps that a launch is now dated for the second quarter at about 60,000 more requests per second, and that a new hardware generation lands in the third. FinOps answers that a one-year commitment renews in the second quarter. So the two size the renewal to the declared launch and the coming generation, not to last year's usage.

A mid-sized company may have one person doing all five. The split still helps, because it says which question each number answers ([settings](settings.md)).

## Where we're unsure

1. **Should FinOps and capacity planning be one team** once AI capacity is scarce, or does each need its own owner? No public account of such a merger was found.
2. **Who decides the size of a reservation** when the usage history says one thing and the launch plan says another?
3. **How should a buffer be priced** so FinOps stops reporting it as waste without hiding real waste behind it?

## Where this comes from

Seed paper: Section 3 (what is published), Section 4 (three prices), Section 5.2 (the cost equation and the variance split), Section 6.3 (buffers), Section 7 (the worked example), Section 9.2 (the mechanisms and their owners), Section 9.3 (the unallocated line and efficiency), Section 11 (the AI era) and Section 12 (mid-sized companies). References cited by number are in the paper's references. The one-line reading, the translation table, the calendar and the split are this guide's [argued]. The sources below are new to this page and were checked in December 2026.

**Sources.**

- FinOps Foundation. "FinOps for Data Center," FinOps Framework technology category, the current text of the seed paper's [22]: https://www.finops.org/framework/technology-categories/data-center/
- FinOps Foundation. "FinOps for Data Center: Applying the FinOps Framework," working group paper, updated 12 March 2026: https://www.finops.org/wg/finops-for-data-center-applying-the-finops-framework/
- FinOps Foundation. "How to Forecast AI Services Costs in Cloud," working group paper, updated 7 July 2025: https://www.finops.org/wg/how-to-forecast-ai-services-costs-in-cloud
- FinOps Foundation. "Forecasting" capability, FinOps Framework: https://www.finops.org/framework/capabilities/forecasting/
- FinOps Foundation. "Intersecting Disciplines" capability, FinOps Framework: https://www.finops.org/framework/capabilities/intersecting-disciplines/
- FinOps Foundation. "Rate Optimization" capability, FinOps Framework: https://www.finops.org/framework/capabilities/rate-optimization/
- FinOps Foundation. State of FinOps 2026: https://data.finops.org/
- Markanastasakis, V. "FinOps Framework 2026: Executive Strategy, Technology Categories, and Converging Disciplines." FinOps Foundation, 19 March 2026: https://www.finops.org/insights/2026-finops-framework/
- Woo, T. "AI capacity scarcity shifts the goals of FinOps." Forrester, 3 November 2026: https://www.forrester.com/blogs/ai-capacity-scarcity-shifts-the-goals-of-finops/
