---
title: Capacity planning and FinOps
seoTitle: Capacity planning vs FinOps: how they differ and how they work together
short: FinOps manages what the bill buys. Capacity planning makes sure there is something to buy, in the right shape, when it's needed. Where they overlap, where they clash, and how to split the work.
description: Capacity planning vs FinOps: FinOps manages cloud and AI spend and its value; capacity planning secures supply ahead of demand. How they differ, where they clash, and how to split the work.
kind: across
order: 24
cadence: all
altitude: envelope, portfolio, unit
levels: practicing, leading, capital
seed: 2, 3, 4, 6.3, 9.3, 11, 12
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public sources. Discussion: [The Commons](https://github.com/anacay/cpp/discussions).*

## The short answer

**FinOps** asks: are we getting value for what we spend? It works from the bill: allocation, forecasts of spend, rates and commitments, waste. The FinOps Foundation calls it "an operational framework and cultural practice" for maximizing the business value of technology (FinOps Foundation, March 2026; sources at the end).

**Capacity planning** asks: will the right supply be there when demand arrives? It works from physical units and lead times: machines, accelerators, power, buildings, and the dates by which each must be ordered ([commit points](concept-commit-points.md)).

The seed paper's opening equation shows where they meet. A team's bill multiplies three numbers: its demand, the resource each unit of demand uses (the *coefficient*), and the price of that resource (the *rate*) (Section 2). FinOps lives mostly on the rate and the bill. Capacity planning lives mostly on the coefficient and the supply behind it. Neither can do its job well without the other's number. This practice reads the two as complements, not rivals; see [who does what](/related-work/#cpp-and-finops).

## How they differ

| | FinOps | Capacity planning |
|---|---|---|
| **Starts from** | The bill | Demand and supply |
| **Main unit** | Dollars, per team or product | Machines, accelerators, megawatts, per place and time |
| **Horizon** | Mostly months; the commitment term at most | Weeks to years; as far ahead as the slowest supply layer |
| **Typical question** | Who spent this, and was it worth it? | Will we have it, and who carries the gap if not? |
| **Failure it fears** | Waste and surprise bills | Running short, or stranded capacity of the wrong shape |
| **Grew up in** | Public cloud | Data centers, hyperscale fleets, telecoms |

Both are older and broader than this table. FinOps now covers data centers and AI, not just public cloud [22]. Capacity planning in public cloud is mostly about commitments and quotas, not buildings (Section 12).

## Where they overlap

- **Forecasting.** FinOps forecasts spend [108]; planning forecasts demand in physical units. A spend forecast that ignores a launch declaration is wrong in the same way a capacity plan is ([demand and declarations](concept-demand-and-declarations.md)).
- **Allocation and chargeback.** FinOps allocates the bill [21, 99]. Planning needs the same split, by caller and driver, to own coefficients. The unallocated remainder needs one owner, whichever side holds it (Section 9.3).
- **Commitments.** Buying reserved capacity or committed spend is a FinOps lever and a planning commit point at once. A discount is not the same as capacity: a committed-spend deal can save money and still leave the team without machines. FinOps sizes it from usage history; planning knows what is coming. Each needs the other's view.
- **Unit economics.** Cost per request or per token is a coefficient times a rate. "The unit economics of inference are non-stationary," as the FinOps Foundation puts it [106]: both numbers move, and someone has to own each one.

## Where they pull apart

**Idle capacity.** FinOps sees unused capacity as waste. Planning sees some of it as a buffer, bought on purpose against a slow supply layer. Both are right about different slices. The seed paper's answer is to price the buffer and give it an owner, so the unused line splits into deliberate reserve and real waste (Section 6.3, [buffers and reserves](concept-buffers-and-reserves.md)).

Scarcity sharpens this. When AI capacity is hard to get, holding idle accelerators can be the rational choice, because losing access costs more than paying for unused time. One analyst now argues FinOps "becomes less about reducing costs and more about governing scarcity": deciding who gets limited capacity, when, and for what (Forrester, November 2026).

**Efficiency savings.** When a team cuts its footprint, FinOps books a saving. Planning may want the freed capacity for the next launch. Agree the split before any saving is known (Section 9.3).

**One price for three jobs.** Recovering cost, ranking asks and signalling scarcity need different prices. A single rate set by finance does all three badly when supply is short ([three prices](concept-three-prices.md), Section 4).

## How to split the work

One workable split, offered as a starting point:

1. **Demand and its drivers:** the product teams, with planning holding them to a declared, staged forecast.
2. **The coefficient:** the service owner, with a version history; planning checks it, FinOps uses it.
3. **Supply and commit points:** planning, including when to buy commitments and reservations.
4. **The rate and the allocation:** finance and FinOps, agreed with planning before misses, not after.
5. **The miss:** split into volume, coefficient and rate, each with its owner. FinOps reports it; planning explains the volume and coefficient pieces.

A mid-sized company may have one person doing all five. The split still helps, because it says which question each number answers ([settings](settings.md)).

## Where we're unsure

1. **Should FinOps and capacity planning be one team** once AI capacity is scarce, or does each need its own owner?
2. **Who decides the size of a reservation** when the usage history says one thing and the launch plan says another?
3. **How should a buffer be priced** so FinOps stops reporting it as waste without hiding real waste behind it?

## Where this comes from

Seed paper: Section 2 (why cost drivers exist), Section 3 (what is published), Section 4 (three prices), Section 6.3 (buffers), Section 9.3 (the unallocated line and efficiency), Section 11 (the AI era) and Section 12 (mid-sized companies). References cited by number are in the paper's references. The sources below are new to this page and were checked in December 2026.

**Sources.**

- FinOps Foundation. "What's new in the 2026 FinOps Framework," 19 March 2026: https://www.finops.org/insights/2026-finops-framework/
- Woo, T. "AI capacity scarcity shifts the goals of FinOps." Forrester, 3 November 2026: https://www.forrester.com/blogs/ai-capacity-scarcity-shifts-the-goals-of-finops/
