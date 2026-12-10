---
title: A memory shortage, 2027–28
seoTitle: Capacity planning through a memory shortage: a 2027–28 scenario
short: An invented scenario, built on the public record of late 2026. Memory stays short for two years. How a fleet prepares, adapts and gets more from the memory it already has.
description: An invented 2027–28 scenario: memory stays short for two years. How a fleet prepares, adapts and gets more from the memory it already owns.
kind: note
order: 6
cadence: annual, quarterly, monthly, weekly
altitude: envelope, region, portfolio, unit
levels: practicing, leading, capital, supply
seed: 4, 5.3, 6.1, 6.2, 6.4, 6.5, 6.6, 6.7, 7, 9.2, 9.3, 13
author: Guillermo Martinez
reviewers:
---

*Stage: working note. Status: draft, open for argument. The question: what does the practice do when the binding resource is short for everyone, for years, and money can't buy more of it? Related: Section 6.1, Section 6.2, Section 6.4, Section 9.3. Discussion: open a thread under Proposals.*

*Provenance, dated 10 December 2026. Written in December 2026 from the seed paper and public sources. The scenario is invented; the market facts it starts from are public and dated. It uses no confidential information and describes no company's internal practice. Anyone can develop it; its first author doesn't extend it after 13 December 2026.*

## The seed

The seed paper's worked example already turns on memory. "X's memory grows with stored data, not requests," the intake asked only about CPU, and the high-memory machines arrived a quarter after launch (Section 7). That was one service, one launch and one shape, short for a few months.

This note asks a larger question. What if memory is short for every buyer at once, for two years? Then no stocked pool exists to bridge from, and a bigger budget doesn't fix it. The scenario below is invented. The market it starts from is not.

## What the public record says, as of December 2026

These are reported facts and provider statements, each dated. They are the starting line, not a forecast.

- **The makers expect 2027 to be the worst year.** In July 2026, SK hynix's chief executive said: "We forecast that next year will be the worst year in the industry's history from the supply perspective." He added that demand would "remain higher than our supply capacity even beyond 2030" (as reported by Tom's Hardware).
- **New fabs arrive slowly.** IEEE Spectrum lists new memory plants starting production from 2027 to 2028, and one not in full production until 2030. It quotes Intel's chief executive: "There's no relief until 2028."
- **Prices rose fast.** Counterpoint Research reported DRAM prices up "80 to 90 percent" in one quarter of early 2026 (via IEEE Spectrum). TrendForce reported contract prices up a further 15 to 18% for the third quarter (via Tom's Hardware).
- **Supply is sold forward.** An analyst told EE Times that "Long-term supply agreements now cover a significant portion of industry output." Another said next year's new capacity "seems to be fully committed."
- **Suppliers choose whom to serve.** Micron left its consumer business in December 2025 "to improve supply and support for our larger, strategic customers in faster-growing segments" (Micron statement, reported by The Register). EE Times reports that AI customers "will continue receiving preferential treatment as long as supply remains constrained."
- **Buyers are already re-shaping.** TrendForce reported in August 2026 that several cloud providers are "evaluating lower HBM capacities for their next-gen in-house AI ASICs." It also reported that cloud providers and server makers cut server memory module capacities in the first half of 2026.

The last item matters most here. The industry is already doing what the seed paper calls re-shaping: changing the ask instead of only cutting it (Section 6.1).

## The scenario

Everything in this section is invented and illustrative.

It is January 2027. Service X, the seed paper's shared document store, plans its next growth step. Product A's data keeps growing, and X needs another 1.6 TB of memory by the second quarter. X ordered it in mid-2026, under a long-term agreement. Three things have changed since the worked example:

- **Lead time.** High-memory machines took two quarters to arrive. Now the cautious lead time is four.
- **Allocation.** In January, supply confirms only 70% of X's order. The agreement has a price floor.
- **Price.** Memory costs twice what it did per GB. Cores cost the same.

Nothing else is short. Power, buildings and cores are fine. So memory is the binding dimension, fleet-wide, for as long as the shortage lasts.

## What changes in the numbers

**Memory's weight in the common unit doubles.** The seed paper's normalized machine unit (NMU) weights a core at 0.016 and a GB at 0.001 (Section 6.1). Re-weighted for the new price, a GB is 0.002 [argued].

| Machine | Old weight | New weight | Memory's share |
|---|---|---|---|
| Standard (50 cores, 200 GB) | 0.8 + 0.2 = 1.0 | 0.8 + 0.4 = 1.2 | 20% → 33% |
| High-memory (50 cores, 600 GB) | 0.8 + 0.6 = 1.4 | 0.8 + 1.2 = 2.0 | 43% → 60% |

The worked example's re-shaped ask, two standard and two high-memory machines, was 4.8 NMU. At the new weights it is 2 × 1.2 + 2 × 2.0 = 6.4. Nothing in the ask changed. Only the price of its binding dimension did.

**The shadow price climbs further than the price.** The seed paper's point is that a scarce dimension can be "worth more than its cost share" (Section 6.1). Here memory can't be bought at any price beyond the allocation. So its shadow price is set by the next-best way to free a GB, not by the price list [argued]. That makes efficiency, reuse and re-shaping the real supply.

**The gap is dated.** X ordered 1.6 TB and was confirmed for 70% of it: 1.6 × 0.7 = 1.12 TB. The gap is 0.48 TB, or 480 GB, from the second quarter. It goes on the fulfillment ledger with an owner (mechanism 5).

## Prepare: the annual and quarterly work

**Name memory as the binding dimension, in public.** Re-weight the common unit each cycle while the shortage lasts. The seed paper calls re-weighting "a partial fix; a shadow price is the full one" (Section 6.1). Publish both, so asks heavy in memory stop looking cheap [argued].

**Ask about memory first.** It is now the slowest attribute. The seed paper's rule applies: "Ask for slow attributes first" (Section 9.3). Its re-fit for Service X adds a second driver, "data stored, with its own coefficient (memory per GB stored)" (Section 7). Every memory-heavy service needs that driver before the shortage, not during it.

**Move the commit points.** A longer cautious lead time moves each memory commit point earlier (Section 6.5). In this scenario it moves two quarters. Some launches will still be only an intent when their memory must be ordered.

**Buy forward, but only the base.** Long-term agreements are the slow layer now. The seed paper's rule fits: "send a vendor the base, hold the high as options, and keep internal padding from reaching it" (Section 6.2). Suppliers that ration also score your forecasts. A buyer whose orders run high gets discounted [argued, after the seed paper's reading of the rationing game in Section 6.2].

**Write the shortage rule now.** "Shortage rules come before the shortage" (Section 9.3). Decide who goes short first, by class of demand. Don't split it pro rata: rules that reward bigger orders make buyers "order more than they need to gain a more favorable allocation" [A5].

**Write the landing rule for freed memory.** The paper says "Efficiency is a funding source" (Section 9.3). In this scenario, it is the main one. Agree now where freed memory lands, before anyone frees any. "A rule agreed in advance is a contract; one proposed after the savings appear is a request" (Section 9.3).

## Adapt: the monthly and weekly work

**Re-shape before you cut.** Ask which part of the working set really needs fast memory. The paper's advice is to question the assumption, not the total (Section 6.1). The industry is doing this at the largest scale, as the TrendForce report shows.

**Label memory approvals honestly.** An approval that supply hasn't answered is *uncommitted*, "a firmness class of its own" (Section 6.1). In a long shortage, most new memory asks start there. Say so, so holders know their odds.

**Bridge, and date every bridge.** The seed paper's bridge table applies, read for memory (Section 6.4):

- *Reclaim idle or over-held memory.* Days to weeks. Microsoft's Pond paper measured "up to 25% of DRAM" stranded as cores fill [57].
- *Shift demand across regions or time.* Fast for stateless work, slow for stateful work like Service X.
- *Defer decommission of older hardware.* Its memory stays in service, at a "Power, efficiency and reliability penalty."
- *Clear trades between teams.* A team with spare memory and short of cores meets one with the opposite. The paper's example is exactly this trade (Section 6.4).

**Keep the ledger by shape.** A total hides which shape is short. Memory per core is the shape that matters this year [argued].

## Get more from what you own

In a long shortage, the fleet is the nearest memory supply. Each lever below has a published result behind it. Each also has a lead time, a cost and an owner, like any other supply. The results are each operator's or author's own, on their workloads. Yours will differ. The times are this note's judgment of orders of magnitude, not sourced figures.

| Lever | Published result | Time to memory | What it costs |
|---|---|---|---|
| **Pool memory across servers** | Pond: DRAM costs cut "by 7% with performance within 1-5%" (Li et al., 2023) | Quarters to years: needs new hardware (CXL) | Capital, latency, a new failure domain |
| **Compress or tier cold pages** | Google's far-memory paper: on average 20% of data sits in a compressed tier that is "significantly cheaper (67% or higher memory cost reduction)" (Lagar-Cavilla et al., 2019) | A quarter: a software rollout | CPU for compression; a small latency hit on cold pages |
| **Place pages across tiers** | Meta's TPP: within "<1%" of all-local memory, "18% better than today's Linux" (Al Maruf et al., 2023) | Quarters: needs a slower tier to place into | Engineering; tuning per workload |
| **Reuse memory from retired servers** | GreenSKU: "reused old DRAM via CXL, and reused old SSDs" (Wang et al., 2024) | Quarters: qualification and new boards | The harvest gates of [Second lives](note-second-lives.md) |
| **Serve AI models with less memory waste** | vLLM: "2-4×" throughput at the same latency, by managing the model's working memory (the KV cache) like virtual memory (Kwon et al., 2023) | Weeks to a quarter: a serving-stack change | Engineering; testing per model |

Three rules keep these honest [argued]:

1. **Book them as supply, in stages.** A lever planned isn't memory delivered. Book it the way supply is booked: planned, rolling out, measured, available. Score it promised against actual, like any supplier (Section 6.7 and Section 9.2, mechanism 11).
2. **Restate the coefficient when one lands.** Compression or tiering changes memory per GB stored. That is a split: "restate the coefficient series on the new basis" (Section 5.3). Otherwise next year's forecast counts the saving twice, or not at all.
3. **Pay the owner.** Freed memory lands where the landing rule says. If the team that freed it sees nothing, the next lever doesn't get built (Section 9.3).

## The example, through 2027

Invented and illustrative. Service X enters 2027 with 6 TB of installed memory and a 480 GB gap from the second quarter.

| Lever | Memory | Lands | Owner |
|---|---|---|---|
| Reclaim over-held memory: 3% of 6 TB | 180 GB | Weeks | X, with the holders |
| Keep one old 400 GB machine past decommission | 400 GB, as a bridge | Weeks | X; the penalty sits on X's line |
| Compress cold pages: half of 20% of 6 TB is eligible (600 GB); at 3 : 1 it is stored in 200 GB | 400 GB | Two quarters: a stateful store, tested service by service | X's engineers |

- Reclaim covers 180 of the 480 GB in the second quarter. The bridge covers the other 300 until compression lands in the third.
- Once compression lands, reclaim plus compression give 180 + 400 = 580 GB. That covers the gap with 100 GB to spare.
- The old machine then retires on a date set in advance. The 100 GB spare goes where the landing rule says.
- X restates its memory coefficient on the new basis. Product A's rate falls with it.

Every number here is invented to show the shape. The compression ratio and the eligible share are assumptions to test, not results.

## What goes wrong

- **Padding to the supplier.** Teams inflate forecasts to win allocation. The supplier sees it and discounts all of them.
- **A pro-rata split.** Everyone gets 70%, and the launch that mattered most slips with the rest.
- **Efficiency booked as savings.** Finance takes the freed memory. Teams stop freeing it.
- **Bridges that never retire.** Old machines kept "for a quarter" are still running in 2029, failing more often each year.
- **Buying the high at the top of the cycle.** Memory is "a highly cyclical industry with huge booms and devastating busts" (IEEE Spectrum). Long agreements with price floors become liabilities when prices fall.

## When it ends

Shortages end, and this one will too. Plan the exit before it arrives [argued]:

- **Watch the agreements, not just the price.** A floor price outlives the shortage that justified it. Know each agreement's term and release clauses before you sign it (Section 6.2).
- **Keep the efficiency.** Freed memory is cheaper than bought memory even after prices fall. Keep the levers running and the coefficient restated.
- **Retire the bridges on their dates.** The deferred machines go first.
- **Re-weight the common unit back down.** Memory's weight follows its price. Its shadow price falls to its weight once nothing is stranded (Section 6.1).
- **Expect prices to fall slowly.** IEEE Spectrum notes that "prices come down much more slowly and reluctantly than they go up."

## Where we're unsure

Open questions, each an invitation. To take one up, open a discussion; the [join page](/join/) shows how.

1. **How much memory does a typical fleet hold idle or cold?** The published figures come from a few large operators, on their own workloads. [unmeasured]
2. **How should a scarce dimension be priced when it can't be bought?** The shadow price is set by the next-best lever. Nobody has published how to compute it across many levers at once. [argued]
3. **How much allocation does a buyer's forecast record earn?** Suppliers say they ration. None publishes how. [unmeasured]
4. **When does a long agreement stop paying?** At what point in the cycle does a price floor cost more than the security it bought? [unmeasured]
5. **Does one driver move memory and accelerators together?** AI demand drives both. The paper warns: "Name the driver; don't infer independence from a low measured correlation" (Section 6.6). [argued]

## Where this comes from

The scenario and its mistakes are the practice's own.

**Seed paper:**
- Section 6.1: the common unit, the shadow price, stranding, re-shaping and firmness classes.
- Section 6.2: supplier rationing, buying the base and holding options.
- Section 6.4: bridges and clearing.
- Section 6.5 and Section 6.7: lead times, commit points and supply stages.
- Section 5.3: restating a coefficient after a split.
- Section 7: Service X, and its memory driver.
- Section 9.2 and Section 9.3: mechanism 11, shortage rules and the landing rule for efficiency.
- References used from the paper: [57] (Pond) and [A5].

**Related notes:** [Second lives](note-second-lives.md) covers reuse of parts from retired servers, and [Case 3](case-kuantillion-cloud.md) a flash shortage. [Buildings at AI density](note-buildings-at-ai-density.md) covers the slowest layer.

**Sources.** These are new to this note, checked 10 December 2026. Reporting on the market is labeled with its outlet; provider statements are quoted for their terms only.

- Roach, J. (11 July 2026). *SK hynix says 2027 will be the worst year for memory shortage.* Tom's Hardware, quoting Reuters: https://www.tomshardware.com/pc-components/dram/sk-hynix-says-2027-will-be-the-worst-year-for-memory-shortage-forecasts-crunch-to-last-until-2030-ceo-shares-grim-outlook-on-the-day-sk-hynix-gets-listed-on-nasdaq
- Moore, S. K. (10 February 2026). *How and when the memory chip shortage will end.* IEEE Spectrum: https://spectrum.ieee.org/dram-shortage
- Hilson, G. (October 2026). *AI infrastructure demand keeps DRAM supply tight through 2027.* EE Times Asia: https://www.eetasia.com/ai-infrastructure-demand-keeps-dram-supply-tight-through-2027/
- TrendForce (5 August 2026). *DRAM supply to remain tight in 2027, prompting NVIDIA to lower HBM configurations for Rubin Ultra.* Republished by I-Connect007: https://iconnect007.com/article/151071/dram-supply-to-remain-tight-in-2027-prompting-nvidia-to-lower-hbm-configurations-for-rubin-ultra/151068/design
- Mann, T. (3 December 2025). *Micron ditches consumer memory brand Crucial to chase AI riches.* The Register, with Micron's statement: https://www.theregister.com/2025/12/03/micron_cuts_crucial/
- Li, H., et al. (2023). *Pond: CXL-based memory pooling systems for cloud platforms.* ASPLOS '23 (reference [57] in the seed paper): https://arxiv.org/abs/2203.00241
- Lagar-Cavilla, A., et al. (2019). *Software-defined far memory in warehouse-scale computers.* ASPLOS '19: https://research.google/pubs/software-defined-far-memory-in-warehouse-scale-computers/
- Al Maruf, H., et al. (2023). *TPP: Transparent page placement for CXL-enabled tiered-memory.* ASPLOS '23: https://doi.org/10.1145/3582016.3582063
- Wang, J., et al. (2024). *Designing cloud servers for lower carbon.* ISCA '24: https://www.pdl.cmu.edu/PDL-FTP/CloudComputing/Wang_ISCA24_abs.shtml
- Kwon, W., et al. (2023). *Efficient memory management for large language model serving with PagedAttention.* SOSP '23: https://arxiv.org/abs/2309.06180

Their application to capacity planning is argued, not measured.
