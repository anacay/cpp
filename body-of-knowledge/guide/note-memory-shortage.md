---
title: A memory shortage, 2027–28
seoTitle: Capacity planning through a memory shortage: a 2027–28 scenario
short: An invented scenario, built on the public record of late 2026. Memory stays short for two years. How a fleet measures what it holds, governs the scarce dimension, secures supply, frees memory and shapes demand.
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

This note asks a larger question. What if memory is short for every buyer at once, for two years? The scenario below is invented. The market it starts from is not.

## Why a memory shortage is different

Most shortages a planner meets are local: one shape, one site, one quarter. A bridge covers them, and the order that fixes them is already placed. A market-wide memory shortage breaks five of the planner's usual assumptions at once.

1. **Money stops being the lever.** Above the supplier's allocation, no price buys more. The budget can be approved and the memory still not arrive. The question moves from "can we afford it?" to "who gets it?" [argued].
2. **Memory is in every machine.** A server ships only when all its parts do. A memory shortage stalls services that never thought of themselves as memory-bound, including ones whose binding dimension is CPU [argued].
3. **AI and general compute draw on the same fabs.** Each high-bandwidth memory (HBM) chip "is made up of as many as 12 thinned-down DRAM chips" (IEEE Spectrum). AI demand pulls wafers away from ordinary server memory. Suppliers also serve AI customers first (EE Times). So the general fleet is short even where AI demand is not its own.
4. **It outlasts the plan.** Two years is longer than the annual plan and its commit points. The next order must be placed before the current plan is known to be right (Section 6.5).
5. **Much of the answer is already installed.** Published studies of large fleets find memory stranded, idle or cold at scale. Pond measured "up to 25% of DRAM" stranded as cores fill [57]. Meta's offloading saved "20-32% of the total memory" across its fleet (Weiner et al., 2022). This is what makes the shortage workable.

**The problem, stated plainly.** For 2027–28, the planner's job is not to buy more memory. It is to grow the products that matter most on the memory already installed, plus a confirmed allocation. And it is to do that without leaving the fleet over-committed when the shortage ends [argued].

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

Nothing else is short. Power, buildings, cores and flash are fine. So memory is the binding dimension, fleet-wide, for as long as the shortage lasts.

## What changes in the numbers

**Memory's weight in the common unit doubles.** The seed paper's normalized machine unit (NMU) weights a core at 0.016 and a GB at 0.001 (Section 6.1). Re-weighted for the new price, a GB is 0.002 [argued].

| Machine | Old weight | New weight | Memory's share |
|---|---|---|---|
| Standard (50 cores, 200 GB) | 0.8 + 0.2 = 1.0 | 0.8 + 0.4 = 1.2 | 20% → 33% |
| High-memory (50 cores, 600 GB) | 0.8 + 0.6 = 1.4 | 0.8 + 1.2 = 2.0 | 43% → 60% |

The worked example's re-shaped ask, two standard and two high-memory machines, was 4.8 NMU. At the new weights it is 2 × 1.2 + 2 × 2.0 = 6.4. Nothing in the ask changed. Only the price of its binding dimension did.

**The shadow price climbs further than the price.** The seed paper's point is that a scarce dimension can be "worth more than its cost share" (Section 6.1). Here memory can't be bought at any price beyond the allocation. So its shadow price is set by the cheapest remaining way to free a GB, not by the price list [argued]. That makes efficiency, reuse and re-shaping the real supply.

**The gap is dated.** X ordered 1.6 TB and was confirmed for 70% of it: 1.6 × 0.7 = 1.12 TB. The gap is 0.48 TB, or 480 GB, from the second quarter. It goes on the fulfillment ledger with an owner (mechanism 5).

## The response, in five moves

The response has five moves. They run in parallel, at different cadences, with different owners. Each one below says what to do, who owns it, and how you know it is working. Owners follow the seed paper's mechanisms where it names one; the rest are [argued].

### 1. Measure the memory you hold

*First month, then monthly. Owner: planning, with each service owner.*

You can't free memory you can't see. Before the shortage bites, build a **memory ledger** for the installed fleet, by shape and site [argued]:

| Line | What it counts | Why it matters |
|---|---|---|
| Installed | Memory physically in service | The ceiling |
| Allocated | Memory granted to services | What the books say is in use |
| Used | Memory touched in a recent window | What work actually needs |
| Cold | Used, but rarely touched | Candidates for compression or a slower tier |
| Stranded | Installed, but unusable because the server's cores are full | Recoverable only by re-packing or pooling |
| Reserved | Held for redundancy, maintenance or headroom | Already netted out of practical capacity (Section 4) |

Allocated minus used is over-held memory. It belongs on the unused line, with an owner (mechanism 4). Stranded memory belongs on the unallocated line.

Then **measure the coefficient** for every memory-heavy service: memory per unit of its driver. For Service X, that is memory per GB stored, the second driver the seed paper's re-fit adds (Section 7). A service with no memory coefficient can't say what its growth costs in the scarce dimension.

**Working if:** every service over a set size reports used, cold and over-held memory monthly, and the fleet totals reconcile with installed memory.

### 2. Govern the scarce dimension

*Quarterly, with weekly decisions. Owner: the standing arbitration forum (mechanism 10), run by planning.*

- **Publish memory's price and its shadow price.** Re-weight the common unit each quarter while the shortage lasts. The seed paper calls re-weighting "a partial fix; a shadow price is the full one" (Section 6.1). Publish both, so asks heavy in memory stop looking cheap.
- **Budget memory in GB, not only in money.** While money can't buy more, a budget in dollars no longer limits anything. Give each organization a memory allocation in GB, by quarter, alongside its money budget [argued].
- **Rank the demand before cutting it.** The forum keeps a "Ranked list, cut line, decision log with overrides and brokered trades" (mechanism 10). Rank by class, for example: contractual and safety-critical first, then revenue-critical, then growth, then internal tools and batch [argued, illustrative classes].
- **Write the shortage rule now.** "Shortage rules come before the shortage" (Section 9.3). Decide who goes short first. Don't split it pro rata: rules that reward bigger orders make buyers "order more than they need to gain a more favorable allocation" [A5].
- **Label memory approvals honestly.** An approval that supply hasn't answered is *uncommitted*, "a firmness class of its own" (Section 6.1). Most new memory asks start there. Say so, so holders know their odds.
- **Write the landing rule for freed memory.** "Efficiency is a funding source" (Section 9.3). In this scenario it is the main one. Agree where freed memory lands before anyone frees any (mechanism 8). "A rule agreed in advance is a contract; one proposed after the savings appear is a request" (Section 9.3).

**Working if:** every memory decision appears in the forum's log, nobody escalates by volume, and teams that free memory see it land where the rule says.

### 3. Secure what supply you can

*Annual and quarterly. Owner: supply chain, through the supply plan of record (mechanism 11).*

- **Buy forward, but only the base.** Long-term agreements are the slow layer now. The seed paper's rule fits: "send a vendor the base, hold the high as options, and keep internal padding from reaching it" (Section 6.2).
- **Forecast honestly to suppliers.** Suppliers that ration also score your forecasts. A buyer whose orders run high gets discounted [argued, after the seed paper's reading of the rationing game in Section 6.2].
- **Move the commit points.** A longer cautious lead time moves each memory commit point earlier (Section 6.5). In this scenario it moves two quarters. Put every memory order and agreement date on the commit-point map (mechanism 13).
- **Widen what you can accept.** Qualify more than one module size, supplier and server configuration, so supply can fill an order with what it has. Each qualification has its own lead time. Start before you need it [argued].
- **Re-shape the server, not only the ask.** A lower memory-per-core ratio for new standard machines saves memory across the whole fleet. Keep a separate, smaller pool of high-memory machines for the work that needs them [argued]. Test the performance cost first: fewer or smaller modules can mean less memory bandwidth.
- **Count retiring servers as supply.** Memory in machines due to retire is the nearest stock. Either defer the retirement, as a dated bridge, or harvest the modules for reuse. [Second lives](note-second-lives.md) sets out the gates a harvested part must pass.

**Working if:** confirmed allocation is known per quarter, every gap has a date and an owner, and no order is placed after its commit point.

### 4. Free memory in the fleet

*Monthly. Owner: each service owner, with platform teams.*

In a long shortage, the fleet is the nearest memory supply. Order the levers by how fast they deliver. The published results below are each author's own, on their workloads; yours will differ. The times are this note's judgment of orders of magnitude, not sourced figures.

**Weeks: take back what is held but not used.**
- Reclaim over-held memory: shrink allocations to used plus a stated headroom.
- Re-pack servers to release stranded memory. Pond measured "up to 25% of DRAM" stranded as cores fill [57].
- Retire idle services and stale caches.

**A quarter: store cold memory more cheaply.**
- **Compress cold pages.** Google's far-memory system kept on average 20% of data in a compressed tier that is "significantly cheaper (67% or higher memory cost reduction)" (Lagar-Cavilla et al., 2019).
- **Offload cold memory** to compressed memory or flash. Meta's TMO "has saved between 20-32% of the total memory across millions of servers" (Weiner et al., 2022). Flash isn't short in this scenario, so it is a fair trade.

**Quarters: add tiers and pools.**
- **Place pages across tiers.** Meta's TPP ran within "<1%" of all-local memory, and "18% better than today's Linux" (Al Maruf et al., 2023). It needs a slower tier to place into.
- **Pool memory across servers.** Pond cut DRAM costs "by 7% with performance within 1-5%" (Li et al., 2023). It needs new hardware (CXL), which has its own lead time.
- **Reuse memory from retired servers.** GreenSKU "reused old DRAM via CXL, and reused old SSDs" (Wang et al., 2024).

**For AI serving: shrink the working set.**
- **Page the KV cache**, the memory a model uses to keep track of a conversation. vLLM reached "2-4×" throughput at the same latency by managing it like virtual memory (Kwon et al., 2023).
- **Quantize the KV cache.** KIVI reported "2.6× less peak memory (including model weight)" [Preprint] (Liu et al., 2024).
- **Quantize the weights.** GPTQ reduced weights to "3 or 4 bits per weight" with "negligible accuracy degradation" (Frantar et al., 2023). Accuracy must be checked per model and task.

Three rules keep these honest [argued]:

1. **Book each lever as supply, in stages.** A lever planned isn't memory delivered. Book it planned, rolling out, measured, available. Score it promised against actual, like any supplier (Section 6.7 and Section 9.2, mechanism 11).
2. **Record it and restate the coefficient when it lands.** Compression or tiering changes memory per GB stored. Log it in the discontinuity register (mechanism 6). Then "restate the coefficient series on the new basis" (Section 5.3). Otherwise next year's forecast counts the saving twice, or not at all.
3. **Pay the owner.** Freed memory lands where the landing rule says (mechanism 8). If the team that freed it sees nothing, the next lever doesn't get built.

**Working if:** GB freed per lever, planned against landed, is reported monthly, and landed memory shows up in the allocation.

### 5. Shape demand

*Monthly, at intake. Owner: consuming teams, with planning.*

- **Re-shape before you cut.** Ask which part of the working set really needs fast memory. The paper's advice is to question the assumption, not the total (Section 6.1). The industry is doing this at the largest scale, as the TrendForce report shows.
- **Ask about memory first.** It is the slowest attribute now. "Ask for slow attributes first" (Section 9.3). Every intake asks for the memory coefficient and the driver forecast before cores.
- **Trade what isn't short for what is.** CPU, flash and network are available. Spend them to save memory: compression spends CPU, offloading spends flash, recomputing spends CPU instead of caching [argued].
- **Make product choices visible.** Retention periods, cache sizes, replica counts and context windows all set memory. Put their memory cost in front of the product owner who sets them [argued].
- **Clear trades between teams.** A team with spare memory and short of cores meets one with the opposite. The paper's example is exactly this trade (Section 6.4).
- **Move work to where memory is.** Shift stateless work across regions or time. Stateful work like Service X moves slowly (Section 6.4).

**Working if:** intake asks arrive with a memory coefficient, and the ranked list, not the loudest team, decides who waits.

## The example, through 2027

Invented and illustrative. Service X enters 2027 with 6 TB of installed memory and a 480 GB gap from the second quarter.

| Quarter | What happens | Memory |
|---|---|---|
| Q1 | X builds its memory ledger. It finds 3% of its 6 TB over-held, and 20% cold. It starts testing compression. | Gap known: 480 GB from Q2 |
| Q2 | Reclaim shrinks over-held allocations. One old 400 GB machine stays past decommission, as a dated bridge. | 180 GB reclaimed + 300 GB bridged = 480 GB |
| Q3 | Compression lands. Half of the cold 20% is eligible: 600 GB, stored at 3 : 1 in 200 GB. The bridge retires on its date. | 180 + 400 = 580 GB, 100 GB to spare |
| Q4 | X logs the change in the discontinuity register and restates its coefficient. The spare 100 GB lands where the landing rule says. | Memory per GB stored falls about 7% (400 of 6,000 GB) |

- The bridge is costed and dated before it starts. Its power and reliability penalty sits on X's line.
- In 2028, X's next order is sized on the restated coefficient. It asks for less, and its forecast record with supply improves.
- Every number here is invented to show the shape. The compression ratio and the eligible share are assumptions to test, not results.

## What to watch each week

A short dashboard for the forum, while the shortage lasts [argued]:

1. **The memory gap,** by shape, site and quarter, from the fulfillment ledger.
2. **Allocation confirmed against ordered,** by supplier and quarter.
3. **GB freed by lever,** planned against landed.
4. **Open bridges,** each with its retire date and its penalty.
5. **Over-held, stranded and cold memory,** as shares of installed.
6. **Memory's shadow price,** and its weight in the common unit.

## What goes wrong

- **Padding to the supplier.** Teams inflate forecasts to win allocation. The supplier sees it and discounts all of them.
- **A pro-rata split.** Everyone gets 70%, and the launch that mattered most slips with the rest.
- **Efficiency booked as savings.** Finance takes the freed memory. Teams stop freeing it.
- **Compressing the wrong memory.** Hot pages compressed to hit a target slow the service down. Measure coldness first.
- **Counting a lever twice.** Freed memory booked as supply and also left in the old coefficient inflates both plans.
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

The scenario, the memory ledger, the five moves and their owners beyond the seed's mechanisms, the dashboard and the failure modes are the practice's own [argued].

**Seed paper:**
- Section 4: practical capacity.
- Section 5.3: restating a coefficient after a split.
- Section 6.1: the common unit, the shadow price, stranding, re-shaping and firmness classes.
- Section 6.2: supplier rationing, buying the base and holding options.
- Section 6.4: bridges and clearing.
- Section 6.5 and Section 6.7: lead times, commit points and supply stages.
- Section 7: Service X, and its memory driver.
- Section 9.2 and Section 9.3: mechanisms 4, 5, 6, 8, 10, 11 and 13, shortage rules and the landing rule.
- References used from the paper: [57] (Pond) and [A5].

**Related notes:** [Second lives](note-second-lives.md) covers reuse of parts from retired servers, and [Case 3](case-kuantillion-cloud.md) a flash shortage. [Buildings at AI density](note-buildings-at-ai-density.md) covers the slowest layer.

**Sources.** These are new to this note, checked 10 December 2026. Reporting on the market is labeled with its outlet; provider statements are quoted for their terms only.

*The market:*
- Roach, J. (11 July 2026). *SK hynix says 2027 will be the worst year for memory shortage.* Tom's Hardware, quoting Reuters: https://www.tomshardware.com/pc-components/dram/sk-hynix-says-2027-will-be-the-worst-year-for-memory-shortage-forecasts-crunch-to-last-until-2030-ceo-shares-grim-outlook-on-the-day-sk-hynix-gets-listed-on-nasdaq
- Moore, S. K. (10 February 2026). *How and when the memory chip shortage will end.* IEEE Spectrum: https://spectrum.ieee.org/dram-shortage
- Hilson, G. (October 2026). *AI infrastructure demand keeps DRAM supply tight through 2027.* EE Times Asia: https://www.eetasia.com/ai-infrastructure-demand-keeps-dram-supply-tight-through-2027/
- TrendForce (5 August 2026). *DRAM supply to remain tight in 2027, prompting NVIDIA to lower HBM configurations for Rubin Ultra.* Republished by I-Connect007: https://iconnect007.com/article/151071/dram-supply-to-remain-tight-in-2027-prompting-nvidia-to-lower-hbm-configurations-for-rubin-ultra/151068/design
- Mann, T. (3 December 2025). *Micron ditches consumer memory brand Crucial to chase AI riches.* The Register, with Micron's statement: https://www.theregister.com/2025/12/03/micron_cuts_crucial/

*Freeing memory:*
- Li, H., et al. (2023). *Pond: CXL-based memory pooling systems for cloud platforms.* ASPLOS '23 (reference [57] in the seed paper): https://arxiv.org/abs/2203.00241
- Lagar-Cavilla, A., et al. (2019). *Software-defined far memory in warehouse-scale computers.* ASPLOS '19: https://research.google/pubs/software-defined-far-memory-in-warehouse-scale-computers/
- Weiner, J., et al. (2022). *TMO: Transparent memory offloading in datacenters.* ASPLOS '22: https://www.pdl.cmu.edu/PDL-FTP/NVM/tmo_asplos22_abs.shtml
- Al Maruf, H., et al. (2023). *TPP: Transparent page placement for CXL-enabled tiered-memory.* ASPLOS '23: https://doi.org/10.1145/3582016.3582063
- Wang, J., et al. (2024). *Designing cloud servers for lower carbon.* ISCA '24: https://www.pdl.cmu.edu/PDL-FTP/CloudComputing/Wang_ISCA24_abs.shtml
- Kwon, W., et al. (2023). *Efficient memory management for large language model serving with PagedAttention.* SOSP '23: https://arxiv.org/abs/2309.06180
- Liu, Z., et al. (2024). *KIVI: A tuning-free asymmetric 2bit quantization for KV cache.* [Preprint] arXiv: https://arxiv.org/abs/2402.02750
- Frantar, E., et al. (2023). *GPTQ: Accurate post-training quantization for generative pre-trained transformers.* ICLR 2023: https://arxiv.org/abs/2210.17323

Their application to capacity planning is argued, not measured.
