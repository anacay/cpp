---
title: Kuantillion in a memory shortage: how the practice solves it
seoTitle: Case 4: Kuantillion Cloud in a memory shortage, how capacity planning solves it
short: A practitioner's answer to Case 4. How Kuantillion Cloud re-baselines, re-checks its safeguards, and runs five moves, thirteen tools and planned degradation to get more from the memory it already owns, and how it chooses between cloud customers and its own AI.
description: The practice's answer to Case 4: Kuantillion Cloud through a two-year memory shortage, 2027–28, built on the public record of late 2026.
version: 1.0
locked: 2026-12-13
kind: case
order: 4.1
cadence: annual, quarterly, monthly, weekly
altitude: envelope, region, portfolio, unit
levels: practicing, leading, capital, supply
seed: 3, 4, 5, 5.1, 5.2, 5.3, 5.4, 6, 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 7, 9.1, 9.2, 9.3, 10, 10.2, 10.3, 10.4, 12, 13
author: Guillermo Martinez
reviewers:
---

*Case 4, the practice's answer. The [case page](case-kuantillion-memory.md) sets out the situation in brief. The question: what does the practice do when the binding resource is short for everyone, for years, and more money buys a place in line, not more supply? Related: Section 6.1, Section 6.2, Section 6.4, Section 9.3. Discussion: open a thread under Proposals.*

*Provenance, dated 11 December 2026. Written in December 2026 from the seed paper and public sources. Kuantillion Cloud and Velloran Labs are fictional names. The case page says what each is shaped on. The scenario is invented; the market facts it starts from are public and dated. It uses no confidential information. Where it describes a company's practice, it quotes what that company or its engineers have published. Anyone can develop it; its first author doesn't extend it after 13 December 2026.*

## How this page is organized

This page runs in five parts, and it is long: about four hours end to end. If you lead and have five minutes, go straight to [Leading through it](#leading-through-it-decisions-in-order). Otherwise read it in order if you can, and come back to any part on its own after. For a first pass of about 45 minutes, read [the scenario](#the-scenario), [what changes in the numbers](#what-changes-in-the-numbers), [the five moves](#the-response-in-five-moves) and [the example, through 2027](#the-example-through-2027). The four aren't adjacent, so come back to this list between them.

1. **[The problem.](#why-a-memory-shortage-is-different)** Why a memory shortage is different, including from a GPU shortage; the public record; the scenario; what changes in the numbers; and supply that won't stretch or swap.
2. **[The response.](#the-response-in-five-moves)** Re-baselining the plan and re-checking its safeguards, the five moves, and making efficiency the real supply. Traffic dissected by class sits under move 5; a 30-day calendar follows the tools. Service X through 2027, what each lever risks, an attack in a crunch, and degrading on purpose. Then the people who carry it: trust, fairness and pace. Questioning the organic plan, and forecasting organic memory from its driver. The work on the floor, and reusing old memory behind a new interface. What carries over from Case 3, and how the two shortages run together. Then flash in 2027–28, on its own.
3. **[Where you sit.](#inside-kuantillion-cloud-customers-and-ai-competing-for-the-same-memory)** Inside Kuantillion, which sells cloud and builds AI. Velloran Labs' side of the contract; [the lab's seat](case-kuantillion-memory-lab.md) has its own page. If you are not the largest buyer. Then a streaming service from Case 2, and APIs in a shortage, on both sides of the interface.
4. **[Running it.](#what-to-watch-each-week)** What to watch each week, how to run the response as a program, and what goes wrong.
5. **[Looking ahead.](#what-earlier-shortages-taught)** What earlier shortages taught, what engineering can land by quarter, and how this one ends. Then the decisions in order, for a leader, and what AI and automation can change.

**If you read for the money,** five places carry it. They are [what changes in the numbers](#what-changes-in-the-numbers), the agreement table in [move 3](#3-secure-what-supply-you-can), [tool 8](#8-fund-efficiency-work-from-the-price-it-beats), [one quarter, three orders](#the-example-one-quarter-three-orders) and the finance questions in [when it ends](#when-it-ends).

**If you lead,** six sections carry your decisions [argued]. That label marks this page's own judgment: reasoned, not measured. They are [the safeguards](#then-re-check-the-safeguards), [move 2](#2-govern-the-scarce-dimension), [the ten rules](#ten-rules-for-the-trade-off), [the three orders](#the-example-one-quarter-three-orders), [degrade on purpose](#degrade-on-purpose) and [when it ends](#when-it-ends). The rest is for the teams who run them. [Leading through it](#leading-through-it-decisions-in-order), near the end, puts those decisions in order. It says what to ask for at each stage, and what to tell the board, customers and investors. It also says where to stay out.

**If you own a service or a product,** six places hold what you'll be asked for. They are [move 4](#4-free-memory-in-the-fleet), [tool 3](#3-post-a-standing-price-for-freed-memory), [tool 4](#4-approve-growth-at-the-coefficient-a-team-commits-to), [tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically), [what each lever risks](#what-each-lever-risks) and [degrade on purpose](#degrade-on-purpose).

**If you run a plan,** start at [what changes in the numbers](#what-changes-in-the-numbers) and the [re-baseline](#first-re-baseline-the-plan). Then read [moves 1 to 3](#1-measure-the-memory-you-hold), tools [1](#1-keep-an-efficiency-pipeline-weighted-by-stage), [3](#3-post-a-standing-price-for-freed-memory) and [9](#9-claw-back-unused-memory-onto-a-shelf-automatically), [the three orders](#the-example-one-quarter-three-orders) and [the dashboard](#what-to-watch-each-week).

**If you work in supply or procurement,** four sections carry most of it: [move 3](#3-secure-what-supply-you-can), [flash supply](#supply-agreements-second-sources-and-qualification), [where the seats collide](#the-other-seat-velloran-labs-side-of-the-contract) and [when it ends](#when-it-ends).

**If you came for the engineering,** start at [move 1](#1-measure-the-memory-you-hold). Then read [move 4](#4-free-memory-in-the-fleet), [what each lever risks](#what-each-lever-risks), [degrade on purpose](#degrade-on-purpose) and [flash in 2027–28](#flash-in-2027-28-the-same-problems-harder). Finish with [engineering out of it, by quarter](#engineering-out-of-it-by-quarter).

A key to the numbers. *Moves* 1–5 are the response. *Tools* 1–13 make efficiency the real supply. *Readings* 1–8 are what carries over from Case 3. *Rule 1* to *rule 10*, cited by number, are always the ten rules for one company trading cloud against AI. Other numbered rules stay inside their own section. *Shifts* 1–10, *designs* A–H and *levels* 0–4 are in [what AI and automation can change](#what-ai-and-automation-can-change). The *stages* Light, Region and Stress are in [degrade on purpose](#degrade-on-purpose). *Mechanisms* 1–13 are the seed paper's.

## The seed

The seed paper's worked example already turns on memory. "X's memory grows with stored data, not requests," the intake asked only about CPU, and the high-memory machines arrived a quarter after launch (Section 7). That was one service, one launch and one shape, short for a few months.

This page asks a larger question. Memory here means DRAM: the fast working space a server uses while it runs programs. It is wiped when the power goes off. It comes on small boards, called modules, that plug into the server. What if memory is short for every buyer at once, for two years? The scenario below is invented. The market it starts from is not.

## Why a memory shortage is different

*Part 1 of 5: the problem.*

Most shortages a planner meets are local: one shape, one site, one quarter. A bridge, a temporary stand-in, covers them, and the order that fixes them is already placed. A market-wide memory shortage breaks five of the planner's usual assumptions at once.

1. **Money stops being the lever.** Each maker assigns every buyer a share of its output, called an allocation. Memory sells at two kinds of price. The contract price is agreed in advance for regular deliveries. The spot price is for whatever is for sale today. Above the supplier's allocation, more money buys little: a thin spot market, at prices that move by the hour (Tom's Hardware, citing DigiTimes). The budget can be approved and the memory still not arrive. The question moves from "can we afford it?" to "who gets it?" [argued].
2. **Memory is in every machine.** A server ships only when all its parts do. A memory shortage stalls services that never thought of themselves as memory-bound, including ones whose binding dimension, the resource that runs out first, is CPU [argued].
3. **AI and general compute draw on the same fabs.** Memory chips are cut from thin silicon discs, called wafers, in chip factories, called fabs. AI chips read from DRAM stacked in towers right beside them, called high-bandwidth memory (HBM). Each HBM chip "is made up of as many as 12 thinned-down DRAM chips" (IEEE Spectrum). AI demand pulls wafers away from ordinary server memory. Suppliers also serve AI customers first (EE Times). So the general fleet is short even where AI demand is not its own. Inside a provider that sells cloud and builds AI, the same contest repeats between its own demands, as providers have said on earnings calls ([what companies have said in public](#what-companies-have-said-in-public)).
4. **It outlasts the plan.** Two years is longer than the annual plan and its [commit points](/glossary/#term-commit-point), the last dates each order can still be placed. The next order must be placed before the current plan is known to be right (Section 6.5).
5. **Much of the answer is already installed.** Published studies of large fleets find memory stranded, idle or cold at scale. Stranded memory sits in a server whose processor cores are all taken, so no work can use it. Cold memory is held but rarely touched. Flash is a different kind of memory chip: it keeps data when the power is off. It is slower than DRAM, and far faster than spinning disks. The industry name for it is NAND. Pond measured "up to 25% of DRAM" stranded as cores fill [57]. Meta's offloading to compressed memory and flash saved "20-32% of the total memory" across its fleet (Weiner et al., 2022). This is what makes the shortage workable.

**The problem, stated plainly.** For 2027–28, the planner's job is not to buy more memory. It is to grow the products that matter most on the memory already installed, plus a confirmed allocation. That includes choosing, in the open, between paying customers and the company's own AI. And it is to do that without leaving the fleet over-committed when the shortage ends [argued].

### Not a GPU shortage

Many planners have just lived through a shortage of accelerators: chips built to do the heavy math for AI, of which GPUs are the best known. It is tempting to treat this one the same way. It behaves differently, in eleven ways [argued, except where a source is named]:

| | An accelerator (GPU) shortage | A memory shortage |
|---|---|---|
| **Who feels it** | The AI fleet and the teams that use it | Every server: AI, general compute, storage and the company's own internal services. Network gear, PCs, phones and cars too |
| **How it shows up** | A named order, approved and visible, is late | A server is late because one part inside it is. The ledger shows "servers late", not "memory short" |
| **The unit** | Whole devices, allocated whole | GB, spread across every machine, divisible but hard to move between machines |
| **Who allocates** | Mostly one merchant vendor, which decides who is served. Providers' own chips are a second, smaller line | Three makers hold "the vast majority" of the market (IEEE Spectrum). Then come module makers, server makers and distributors. Your allocation may be your server maker's |
| **Substitutes** | Another vendor's accelerator, an older generation, or rented capacity from a GPU cloud | Server memory, low-power memory and HBM all start as the same wafers. A substitute part rarely exists, but a substitute use often does: compression, tiering, less held per service |
| **Slack in the fleet** | Watched closely, though studies still find chips held and idle ([accelerators](accelerators.md)) | Often a lot, and seldom watched: published studies find memory stranded, over-held or cold at scale [57] |
| **How a shortfall fails** | Work queues, or runs slower | A hard edge: out-of-memory kills, or a server that can't be built |
| **How planning tools see it** | The main cost line, priced and planned on its own | A minor dimension inside the server price, until its weight doubles |
| **The price signal** | Negotiated prices and rental rates, hard to compare | Analysts publish contract and spot prices every quarter |
| **Second life** | An old generation keeps working, at lower output for its power | A module is a standard part. It can be harvested and reused ([Second lives](note-second-lives.md)) |
| **How it ends** | New generations and new supply. Rents on older chips rose through 2026 ([buying accelerator capacity](buying-accelerators.md#prices-dont-only-fall)) | A cyclical market. Memory is "a highly cyclical industry with huge booms and devastating busts" (IEEE Spectrum) |

### The link: one wafer, many markets

The two shortages are linked, and the link spreads the effects across the whole industry.

**The mechanism.** An accelerator's own memory, its HBM, is stacked DRAM, as above. Reporting Micron's talk at Hot Chips in August 2026, Tom's Hardware put HBM at "roughly three times the wafer area of DDR5 for the same capacity." Asked whether newer generations narrow the gap, Micron's speaker said it is "definitely not getting better." DDR5 is today's generation of ordinary server memory. So each GB of HBM uses the wafers of about three GB of ordinary memory [argued, from that figure].

**The size.** In September 2026, a Samsung executive expected HBM to take nearly 30% of the industry's DRAM wafers in 2027. The share then was about 20% (Reuters, via TrendForce News). For example, if HBM takes 30% of the wafers at three to one, it yields about one-eighth of the GB. That arithmetic is this page's, and illustrative.

![A wafer disc split 30 to 70 between accelerator memory and ordinary memory. Because accelerator memory takes roughly three times the wafer area, a bar of GB made shows it at one-eighth and ordinary memory at seven-eighths. Below are the markets the squeeze reaches: accelerator makers, cloud prices, AI servers, network and storage gear, PCs and phones, cars and smaller buyers. Illustrative arithmetic.](figures/case4-one-wafer-many-markets.svg)

*Illustrative arithmetic, from two reported figures.* If accelerator memory takes 30% of the wafers at three to one, it yields about one-eighth of the GB. Every other buyer draws on the rest.

**How it spreads.** Accelerator demand pulls wafers to HBM. Ordinary memory gets scarce and dear for everyone who buys it. The public record of 2026 shows each link:

- **The accelerator makers themselves.** Early supplier plans gave one accelerator maker about 60% of the low-power memory it wanted for 2027. Low-power memory is DRAM built to draw less power, first made for phones. It halved the memory on each module (TrendForce, June 2026).
- **Cloud prices.** One European provider raised cloud server prices by 30 to 37% from April 2026, for existing customers too (Tom's Hardware, February 2026). Another said its memory cost had risen sixfold in a year. It warned of server rental rises of up to 87% (The Register, August 2026).
- **Reserved accelerator capacity.** One large provider raised its price for reserved accelerator blocks by about 15% in January 2026, and about 20% in July. It said such prices are "updated periodically based on supply and demand" (Computing, June 2026). The link to HBM is the outlet's, not the provider's.
- **AI servers.** Server makers reportedly sought up to 45% more for some AI systems already under contract, mainly for memory (Financial Times, via TrendForce News, November 2026).
- **Network and storage gear.** One network equipment maker raised prices. It began "revising contractual terms with channel partners and customers to address evolving component prices" (The Register, February 2026). Storage array makers raised prices too (ITPro, May 2026).
- **PCs and phones.** IDC forecast 2026 shipments down 11.3% for PCs and 12.9% for smartphones. It expected that "some OEMs will opt to reduce average DRAM and NAND configurations in their products." It named the cause: "surging AI infrastructure demand competing with consumer device needs for the same DRAM and NAND capacity" (IDC, February 2026).
- **Device makers' costs.** HP said memory had become 35 percent of a PC's materials cost, up from 15 to 18 percent a quarter earlier (The Register, February 2026).
- **Cars.** Automotive low-power memory was "up about 70% year over year" by January 2026. One analyst wrote that carmakers were "crowded out because other markets could pay more and do so at scale" (Mobility Global, May 2026).
- **Smaller buyers.** Buyers who can't prepay "risk sharply higher quotes within minutes" (Tom's Hardware, citing DigiTimes, March 2026).
- **Flash and hard drives.** IDC's statement covers NAND, the chip behind flash storage, as well as DRAM. One drive maker said: "We're pretty much sold out for calendar '26" (The Register, February 2026). That is the same demand, not the same wafers. A memory shortage and a storage shortage can arrive together ([Case 3](case-kuantillion-cloud.md)).

**The loop, and its brake.** Every accelerator server also needs ordinary memory in its host. So when AI demand drains ordinary memory, it can delay its own servers [argued]. Part of an accelerator shortage is a memory shortage, and accelerator demand deepens the memory one.

The loop has a brake. By March 2026, ordinary memory had become the more profitable product. Micron's chief executive said "non-HBM margins are currently higher than HBM" (via TrendForce News). So makers have a reason to keep wafers in ordinary memory, and buyers have a reason to ask for less HBM per chip. Buyers did ask for less, as the record below shows [argued].

Five consequences for the planner follow [argued]:

1. **Look for memory inside late servers.** Report late deliveries by the part that held them up, or a memory shortage hides inside a "server delay" line.
2. **Measure the slack before you buy.** An accelerator shortage is mostly solved by buying and renting. A memory shortage is partly solved by measurement, because the fleet holds memory it doesn't use.
3. **Treat a GPU plan as a memory plan.** Every accelerator order carries HBM and host memory with it. Put both on the commit-point map (mechanism 13), and watch suppliers' HBM announcements as an early sign for ordinary memory [argued].
4. **Expect the exit to differ.** Accelerator supply ends a shortage one generation at a time. Memory plans must expect prices to fall sharply after the peak. Sign memory agreements with that in view.
5. **Watch the mix, not only the total.** A maker's output can grow while its ordinary memory doesn't. Ask your supplier for its split between HBM and ordinary memory, by quarter [argued].

The pages on [planning AI accelerator capacity](accelerators.md) and [buying accelerator capacity](buying-accelerators.md) cover the accelerator side.

## What the public record says, as of December 2026

These are reported facts and provider statements, each dated. They are the starting line, not a forecast, and they don't all agree.

- **One maker expects 2027 to be the worst year.** In July 2026, SK hynix's chief executive said: "We forecast that next year will be the worst year in the industry's history from the supply perspective." He added that demand would "remain higher than our supply capacity even beyond 2030" (as reported by Tom's Hardware).
- **New fabs arrive slowly.** IEEE Spectrum lists new memory plants starting production from 2027 to 2028, and one not in full production until 2030. It quotes Intel's chief executive: "There's no relief until 2028."
- **Prices rose fast.** Counterpoint Research reported DRAM prices up "80 to 90 percent" within the first quarter of 2026 (via IEEE Spectrum). In July, TrendForce had third-quarter contract prices up a further 15 to 18% (via Tom's Hardware). An October report put the fourth-quarter rise near 20%, and slowing (TrendForce News).
- **Supply is sold forward.** Buyers sign long-term agreements: contracts to buy set amounts over years, often with a promise to pay even for less. EE Times reports that "Long-term supply agreements now cover a significant portion of industry output." An analyst it quotes said next year's new capacity "seems to be fully committed."
- **Suppliers choose whom to serve.** In December 2025, Micron said it would leave its consumer business. Its reason: "to improve supply and support for our larger, strategic customers in faster-growing segments" (Micron statement, reported by The Register). EE Times reports that AI customers "will continue receiving preferential treatment as long as supply remains constrained."
- **Buyers are already re-shaping.** TrendForce reported in August 2026 that several cloud providers are "evaluating lower HBM capacities for their next-gen in-house AI ASICs."
- **The makers' newest statements still say short.** On 30 September 2026, Micron expected conditions "much tighter in calendar 2027 and 2028 than they were in 2026." It added: "we do not have line of sight to when supply and demand will return to balance" (Micron, prepared remarks).
- **The newest forecast says the turn is in sight.** On 27 November 2026, TrendForce expected DRAM contract price rises "to narrow progressively throughout 2027." Its base case, for conventional DRAM, has "contract prices declining across all product categories beginning in 1Q28." It gives no bull case. Its bear case has prices starting to fall in the fourth quarter of 2027.
- **The agreements are long and prepaid, and some are take-or-pay.** Newer agreements "increasingly run for three to five years," with price formulas or floors and prepayments. Some add [take-or-pay](/glossary/#term-take-or-pay) terms, owed whether used or not (The Korea Herald, August 2026, citing a bank's analysis). Micron reported 26 such agreements and $32 billion of customer financial commitments, mostly cash deposits (Micron, prepared remarks).
- **Memory now weighs on budgets.** One analyst firm put memory at "roughly 30% of total hyperscaler capex in calendar year 2026," up from about 8% in 2023 and 2024 (SemiAnalysis estimate, via Tom's Hardware). Capex is money spent on equipment; hyperscalers are the largest cloud providers.
- **Smaller buyers are served last.** Server makers shortened how long a quote holds, and kept the right to re-price until shipment (The Register, February 2026).
- **Flash may part ways with memory.** On 25 November 2026, TrendForce expected "DRAM supply to remain tight throughout 2027." For flash it expected the reverse: "NAND Flash supply is expected to grow significantly in 2027, reinforcing an oversupplied market." Flash reaches servers in SSDs (solid-state drives): storage drives built from flash chips. It said Chinese cloud providers "began scaling back their enterprise SSD procurement plans for 2027 in mid-4Q26." Some had also cut server DRAM orders outside their long agreements. That memory went straight back out: "North American CSPs quickly absorbed the resulting supply availability" (TrendForce, republished by I-Connect007). CSPs are cloud service providers.
- **For flash, the makers and the forecaster disagree as well.** On 19 November 2026, TrendForce forecast flash contract prices falling from the first quarter of 2027. Micron had expected flash to "remain supply constrained in both years," 2027 and 2028 (prepared remarks, 30 September 2026). [Flash in 2027–28](#flash-in-2027-28-the-same-problems-harder) sets the two side by side.
- **One consultancy's report was read as longer.** Summarizing a Deloitte report in August 2026, GamesBeat wrote that tightness "may persist until 2029 or even 2030," if the largest buyers keep buying.

The makers and the forecasters now disagree about 2028. Weigh the dates and the scope [argued]. Micron spoke on 30 September, before the order cuts TrendForce dates to the fourth quarter. The forecast is a contract price; the makers describe supply against demand. That disagreement is the planning problem. A plan that is right only if the shortage lasts two years is a bet, and should be sized like one (Section 6.5).

**Sort the moves by regret.** If the forecasters' bear case comes, some moves still pay and some don't [argued]:

| If prices fall from late 2027 | Moves |
|---|---|
| Still pays | The fulfillment ledger, the re-baseline, reclaim, claw-back, the [regression gate](#10-catch-memory-regressions-before-they-spend-the-supply), [questioning the organic plan](#question-the-organic-plan) |
| Pays less | Bridges, harvest and re-population. Stop each on its date |
| A cost | Long agreements with floors, tier hardware ordered for 2028, capacity funded for 2029 |

*Each of these is built later on the page. The fulfillment ledger lists every gap between what was asked for and what supply confirmed. Reclaim takes back memory a team holds but doesn't use; claw-back does it by a standing rule. A bridge keeps an old server past its retire date. Harvest pulls modules from retiring servers, and re-population puts them into others. The organic plan is growth with no named project behind it: more users, more data.*

Start the first row at once. Size the last row as a bet. Engineering projects sit in all three rows, by their landing date: see [engineering out of it, by quarter](#engineering-out-of-it-by-quarter).

One pattern in this record, and in the link above, matters most here. Buyers are re-shaping: less HBM per chip, smaller server modules, half the memory on a module. The seed paper calls that changing the ask instead of only cutting it (Section 6.1).

## The scenario

Everything in this section is invented and illustrative.

Kuantillion Cloud is the fictional hyperscaler of [Case 3](case-kuantillion-cloud.md). It sells cloud, designs its own chips and builds its own AI. Its largest AI customer is Velloran Labs, a fictional frontier lab on a multi-year contract for hundreds of thousands of accelerators, part delivered and part still to come. The [case page](case-kuantillion-memory.md) sets out the company, with its sources labeled. In late 2026 it set out to stretch its older flash drives through a flash shortage. Now memory is short too.

It is January 2027. Service X, Kuantillion's shared document store and the seed paper's worked example, plans its next growth step. Product A's data keeps growing, and X needs another 1.6 TB of memory by the second quarter. X ordered it in early 2026, under a long-term agreement. Three things have changed since the worked example:

- **Lead time.** High-memory machines took two quarters to arrive. Now the [cautious lead time](/glossary/#term-usual-and-cautious-lead-time), the slow case to plan on, is four.
- **Allocation.** In January, supply confirms only 70% of X's order. The agreement has a price floor: a lowest price X pays, even if the market falls. It commits the maker to an allocation, not to a volume, and names no remedy for a short fill. The fill, or fill rate, is the share of an order that arrives by its due date. The 70% and these terms are invented. Public reports in 2026 put some buyers' fill near 60%.
- **Price.** Memory costs twice what it did per GB. Cores cost the same. The doubling is invented, and mild beside 2026's reported rises.

Flash is tight too, as it was in 2026, but less tight than memory. Power, buildings and cores are fine. So memory is the binding dimension, fleet-wide, and flash is the next one. Any lever that spends flash has a price. Hard drives are on allocation too, as they were in 2026. A lever that sends reads to disk has a price as well. The scenario keeps flash tight, to show the harder case. The newest public forecast has flash loosening in 2027 ([the public record](#what-the-public-record-says-as-of-december-2026)). If it does, offload to flash gets cheaper and moves earlier in the lever ladder. Price it again each quarter. [Flash in 2027–28](#flash-in-2027-28-the-same-problems-harder) works flash through on its own: its ledger, its levers and what the memory plan spends on it.

## What changes in the numbers

**Memory's weight in the common unit doubles.** The seed paper adds cores and memory into one common unit, weighted by price: the [normalized machine unit](/glossary/#term-nmu-normalized-machine-unit) (NMU). It weights a core at 0.016 and a GB at 0.001 (Section 6.1). Re-weighted for the new price, a GB is 0.002 [argued].

| Machine | Old weight | New weight | Memory's share |
|---|---|---|---|
| Standard (50 cores, 200 GB) | 0.8 + 0.2 = 1.0 | 0.8 + 0.4 = 1.2 | 20% → 33% |
| High-memory (50 cores, 600 GB) | 0.8 + 0.6 = 1.4 | 0.8 + 1.2 = 2.0 | 43% → 60% |

The worked example's re-shaped ask, two standard and two high-memory machines, was 4.8 NMU. At the new weights it is 2 × 1.2 + 2 × 2.0 = 6.4. Nothing in the ask changed. Only the price of its binding dimension did.

**The approval gap doubles.** In the worked example the [forum](/glossary/#term-forum) (the body that owns the ranked list of asks, and the [cut line](/glossary/#term-cut-line) that splits it into funded and unfunded) approved 4 NMU, and the cheapest fit was 4.8: a gap of 0.8. At the new weights, four standard machines are 4.8 and the fit is 6.4. The gap is 1.6 NMU. The seed paper said a higher memory weight "would only widen the gap" (Section 7). Here it doubles it.

**The re-weighted unit is no longer normalized.** A standard machine is now 1.2, not 1. Leave it so while the shortage lasts: the drift is the signal. Re-base the unit once, when you re-weight it back down [argued].

**The shadow price climbs further than the price.** The seed paper's point is that a scarce dimension can be "worth more than its cost share" (Section 6.1). Here little memory can be bought beyond the allocation, and only at spot prices. So its [shadow price](/glossary/#term-shadow-price), what one more GB is worth to the plan, is set by the cheapest remaining way to free a GB, not by the price list [argued]. That makes efficiency, reuse and re-shaping the real supply. [Making efficiency the real supply](#making-efficiency-the-real-supply), after the five moves, turns that into practice.

**A lever ladder gives the shadow price a number.** List each way to free a GB, with its cost and its size. Sort by cost. The shadow price is the cost of the last lever you need to close the gap [argued]. For Service X, invented and illustrative:

| Lever | GB freed | Cost per GB freed, per year (illustrative) | What the cost is |
|---|---|---|---|
| Reclaim over-held memory | 180 | $1 | Effort, and friction with the holder |
| Compress cold memory | 400 | $4 | CPU, engineering, a latency test |
| Defer a decommission (bridge) | 300 | $9 | Power, failures, floor space |
| Buy on the spot market | as found | $30 a GB once; about $10 a year over three years | The price, if any is offered in a part you have qualified |

*A part on offer counts only if it is qualified. Each server design is tested and approved with particular parts, its spec; that testing is qualification. Memory in another size, speed or maker may not fit your servers at all.*

X's gap is 480 GB. Reclaim and compression free 580 GB, so the last lever X needs is compression. Its shadow price is $4 per GB a year, not the spot price. Before compression lands, the bridge sets it at $9. The spot rung spreads its price over three years, a planning choice: the premium should pay back before prices fall [argued]. Over a six-year book life, the years its cost is spread across in the accounts, it would be $5 a year. Every dollar figure here is invented to show the method. A rung that offloads to flash would carry the flash it spends, at flash's own shadow price.

![A staircase chart for Service X, cheapest lever first. Reclaim frees 180 GB at $1 per GB a year. Compression frees 400 GB at $4. A bridge frees 300 GB at $9. The spot market is $30 a GB once, about $10 a year. The gap of 480 GB falls inside the compression step, so the shadow price is $4. Illustrative.](figures/case4-lever-ladder.svg)

*Illustrative.* Service X's gap of 480 GB falls inside the compression step. So a GB is worth $4 a year to the plan, not the spot price.

**The gap is dated.** X ordered 1.6 TB and was confirmed for 70% of it: 1.6 × 0.7 = 1.12 TB. The gap is 0.48 TB, or 480 GB, from the second quarter. It goes on the fulfillment ledger with an owner (mechanism 5). That ledger lists every gap between what was asked for and what supply has confirmed, each with an owner and a date.

## Supply that won't stretch, and won't swap

The capacity planning chapter of the SRE book's second edition asks three questions of any supply (Gordon, Kirby, Hixson et al., 2026) [7]. They are its fungibility, its lead time and its elasticity: "How much can your supply adjust both upward and downward?" Lead time runs through this whole page. The other two decide how a shortage plays out. *Elasticity* is how far supply stretches when price or time allows. *Fungibility* is how freely one unit can serve another need. In this shortage, memory has little of either where it matters [argued].

**Elasticity: only the fleet stretches fast.** New memory can't be ordered into existence. Fabs take years, and the makers' mix is moving toward HBM, not away from it ([above](#the-link-one-wafer-many-markets)). Prices rose 80 to 90% in one quarter of 2026, and volume didn't follow ([the public record](#what-the-public-record-says-as-of-december-2026)). Each source of memory stretches on its own clock:

| Source | How fast it stretches | In this shortage |
|---|---|---|
| New memory from the makers | Years for new fabs; quarters for a change of mix | Sold forward under long agreements; the mix moves toward HBM |
| Spot market and distributors | Days, at a price | Thin, and dearest of all |
| Rented cloud memory | Minutes | Until the provider rations; on-demand growth has a floor of zero ([is renting insulation?](#is-renting-insulation)) |
| Memory in retiring servers | Weeks: harvest, test, re-populate | Bounded by technicians and drains ([the work on the floor](#the-work-on-the-floor)) |
| Efficiency levers | Weeks to quarters | The pipeline ([tool 1](#1-keep-an-efficiency-pipeline-weighted-by-stage)) |
| Demand that can bend | Minutes to days | The preemptible class ([rule 5](#ten-rules-for-the-trade-off)) |

The chapter already warns that pools for new AI services, "where global hardware supply is structurally scarce," "typically lack on-demand elasticity and require long lead time provisioning" (Gordon, Kirby, Hixson et al., 2026) [7]. In this scenario, memory joins them. The sources that stretch fastest are all inside the fleet. The chapter also discusses how to "engineer ourselves out of capacity planning altogether using cloud native scaling and elasticity techniques" [7]. Those techniques work while the pool behind the autoscaler can grow. In a memory shortage the pool itself is short, and the planning comes back [argued]. The seed paper's rule fits: "commit early only to what is slow, defer what is fast" (Section 6.2).

Demand has elasticity too. Inside a company, a higher price rations little while budgets are in money, which is why move 2 budgets memory in GB. Outside, cloud customers do respond to price. They re-shape toward leaner machines when memory-rich ones cost more.

**Fungibility: a GB is a GB only on paper.** Memory looks like the most interchangeable resource in the fleet. It isn't. "Every step down the chain spends some fungibility" (Section 6.2), and memory's chain is long:

1. **Wafer.** HBM, server memory and low-power memory share wafers, but only the maker can swap between them.
2. **Module.** Generation, type, density and speed tie a module to the platforms that take it. DDR4 doesn't fit a DDR5 server.
3. **Installed.** A module serves the server it sits in. Memory in an accelerator host can't serve a general-purpose virtual machine ([rule 6](#ten-rules-for-the-trade-off)).
4. **Granted.** A grant serves one service, in one region. Moving it takes a drain, emptying the machines of work first, and a migration.
5. **On the shelf.** The shelf is installed memory that no team holds yet. Returned memory comes back to it in slivers. It serves only work that fits the units it can place ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).

**The same point, at fleet scale.** The second edition of the SRE book frames fungibility as placement, not just quantity. It is "about making that capacity available to the right consumer, in the right location, at the right time." It adds that "this is not a standard multidimensional bin-packing problem, because you can actively influence the size and shape of the bin and its contents." And: "When growth hits physical limits, you must solve demand shaping and supply shaping together." Its levers are "architecting services to tolerate constraints, time-shifting workloads, and improving network connectivity" (Gordon, Kirby, Hixson et al., 2026) [7].

The chapter draws this as a grid of regions against resource families, with some cells stranded and others overloaded. Here is the same shape in this scenario. The fill figures, the share of each pool in use, are invented and illustrative:

| Region | General CPU | Accelerators | High-memory machines |
|---|---|---|---|
| R1 | 55%, stranded: cores idle for want of memory | 90% | 97%, overloaded |
| R2 | 70% | 75% | 92% |
| R3 | 80% | 95%, overloaded | 99%, overloaded |
| R4 | 60% | 50%, stranded: waiting on HBM | 88% |

Read the grid by column, then by row [argued]:

- **The memory column is hot everywhere.** No region can lend memory to another, so moving work between regions helps less than in a CPU crunch. Re-shaping, the first lever, matters more: move work off high-memory machines onto leaner ones ([move 4](#4-free-memory-in-the-fleet)).
- **Stranded cells are memory in disguise.** R1's idle cores and R4's waiting accelerators are short of memory, not of themselves. Count them in the memory ledger, not as spare compute ([move 1](#1-measure-the-memory-you-hold)).
- **Time-shifting still works within a region.** Batch that needs memory can wait for the overnight trough ([move 5](#5-shape-demand); [time zones are a pool too](#13-pool-quota-and-know-when-pooling-breaks)).
- **Connectivity moves the stateless work.** A region with lower memory fill can take stateless work if the network is there. Stateless work keeps no data of its own between requests, so it can run anywhere. Stateful work like Service X moves slowly.

Move 3 keeps fungibility on purpose. There is a catch. A shortage makes fungibility worth more, just when many memory-saving moves spend it. Re-packing onto fixed shapes, custom configurations and slower memory tiers all bind memory to one use. So price it: a lever that binds memory to one shape should free more than the flexibility it costs [argued].

## The response, in five moves

*Part 2 of 5: the response.*

The response has five moves. They run in parallel, at different cadences, with different owners. Each one below says what to do, who owns it, and how you know it is working. Owners follow the seed paper's mechanisms where it names one; the rest are [argued]. Two steps come before all five: re-baseline the plan they run on, and re-check its safeguards. For the order of work, see [starting in the first 30 days](#starting-in-the-first-30-days). For who keeps the moves in step, see [running the response as a program](#running-the-response-as-a-program).

The SRE book's second edition defines capacity planning as "the discipline of forecasting future demand and provisioning the supply to meet it." To do it, "you must balance performance, cost, and reliability—all anchored by your core business goals" (Gordon, Kirby, Hixson et al., 2026) [7]. A shortage takes away the easy half: supply can't simply be provisioned. What remains is the balance, and the moves are how to strike it when memory is the term that won't move [argued].

### First, re-baseline the plan

*Once, in the first month. Owner: planning, with finance and each organization.*

The 2027 plan was built in 2026, and it is already behind. Its curves were fitted, its price floors signed and its orders placed on a world where memory was cheap and arrived on time. A shortage of this size is a shock. The plan stops being a useful baseline. Do this before the five moves run on it [argued].

The SRE book's second edition tells one such story. Its case study, "Throwing the Plan out the Window," covers Google Meet during COVID-19. The service saw growth "of up to 30× over the course of the pandemic, with usage sometimes doubling day over day." The team ran it as "a month-long, high-touch incident response." Its lesson on frameworks fits a re-baseline: "Even though plans had to be thrown out the window, the underlying principles of capacity planning... provided a foundation for the emergency response" (Gordon, Kirby, Hixson et al., 2026) [7].

The seed paper's advice comes from practice: "patching it line by line rarely converges. It works better to pick a date, take a snapshot of actuals, and make that the new baseline" (Section 10.2). In memory terms:

1. **Brief everyone the same way, team by team.** Give each team one short picture: the fleet, the shortage this week, where supply stands, where finance stands. In the seed paper's words, the same picture for everyone "keeps rumors from turning into forecasts" (Section 10.2).
2. **Hold while you re-baseline.** Everyone stays at current memory plus approved growth and buffers. Everything else goes through a stricter review. Label approved growth that supply hasn't confirmed as uncommitted, so no team plans on it [argued]. Say when the hold ends (Section 10.2). The hold is the sponsoring executive's to announce. It binds every organization, and planning owns none of them [argued].
3. **Pick the date, and snapshot actuals.** The snapshot is move 1's memory ledger: installed, allocated, used at peak, cold and over-held, by service. That is the new baseline, not the annual plan.
4. **Re-fit the curves from the snapshot.** Fit the trends to used memory, restated at the break (Section 5.3; [question the organic plan](#question-the-organic-plan)). Old fits stay on file, marked as superseded, so misses can still be traced.
5. **Mark what can't move.** Orders past their commit point, signed price floors and long agreements are fixed inputs, not choices. List them first, with their dates (Section 6.5; mechanism 13). Note beside each any right to push it out (Section 6.2).
6. **Work through the teams one by one.** Broker trades between teams holding excess and teams running short (Section 6.4). The utilization floor is the lowest use rate a team agreed to run at. It is not a demand floor, which guarantees memory (rule 1). Memory that keeps a team below it goes back to the shelf, under the [landing rule](/glossary/#term-landing-rule), the rule agreed in advance for where freed memory goes (mechanism 8; [tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).
7. **Restart the forecast,** from the new baseline, with every [declaration](/glossary/#term-declaration), a team's signed statement of expected demand, refreshed (mechanism 12). Re-sign the utilization floors and the ratios that finance and product signed at the annual cycle (Section 10.2).

Then make it routine. The seed paper suggests running it on a set cadence, or whenever the gap between plan and actual passes a threshold set in money (Section 5.2). In this scenario, re-baseline again when a signpost trips, and once more at the exit ([when it ends](#when-it-ends)) [argued].

**Working if:** within a month, every team plans from the same dated snapshot. The superseded plan is on file. No team is still forecasting from 2026's curves.

### Then, re-check the safeguards

*In the first month, beside the re-baseline. Owner: planning, with reliability engineering, supply and finance.*

A normal annual cycle builds safeguards into the plan: buffers, signed risk ratios, scenarios, options, a risk register. A shortage tests all of them at once. In its first weeks, they are also the first memory anyone reaches for. So check them early, before they are spent [argued].

The same chapter draws the parallel with error budgets. "Just as 100% uptime is the wrong target for reliability, provisioning for every statistical edge case is the wrong target for capacity; you must make deliberate choices based on your explicit risk tolerance." Without a clear target, "a business assumes unclear risks and may be surprised by its actual exposure during an incident" (Gordon, Kirby, Hixson et al., 2026) [7]. The safeguards are where that tolerance is written down. Re-checking them in a shortage is re-stating it, in GB [argued].

The seed paper names six kinds of buffer, "each with its own owner and sizing" (Section 6.3). Add the plan's other safeguards, and ask of each what the shortage does to it:

| Safeguard | What it protects in a normal year | What the shortage does to it | Early action |
|---|---|---|---|
| The informal channels | Every team knowing what capacity exists, and when | Often the first to break: they "can stop overnight" (Section 10.2) | Replace them on purpose: the same brief for every team, then its own forecast worked through with it (step 1 of the re-baseline) |
| Security reserve | Service through an attack | Looks idle between attacks, so it gets raided | Name it per service with security engineering; keep it off claw-back lists ([an attack in a crunch](#an-attack-in-a-crunch)) |
| Redundancy (N+k) | Service through the loss of a failure domain | Looks like idle memory, so it gets raided; new shapes change the domains | Keep it whole. Re-check *k* when machine shapes change ([what each lever risks](#what-each-lever-risks)) |
| Maintenance reserve | Room for repairs and upgrades | Bridges and reused modules raise the repair load | Size it up for an older fleet |
| Queueing headroom | Latency at the peak | Smaller caches and tighter limits eat it | Keep it per service; name who may spend it |
| Forecast-error buffer | Forecast misses | Sized at last year's lead time | Re-size at the error for today's lead time ([longer lead times](#longer-lead-times-wider-errors)) |
| Launch reserve | Declared high scenarios, pooled | Launches tied to one driver land or slip together | Re-check the correlation before pooling (Section 6.6) |
| Inventory buffer (spares, the parts cage) | Failures and quick adds | Bridges draw it down; harvests refill it | Count it by grade, with a floor ([tool 6](#6-count-retired-memory-as-inventory-by-grade)) |
| The signed shortage-to-idle ratio | Which way to err when the range is wide | Both sides got dearer: idle memory costs twice as much, shortage far more | Re-sign it with finance and product (Section 10.2) |
| Base and high scenarios | The range the plan buys against | The high case may no longer be buyable | Add a supply-short case beside them |
| Options and release clauses | Flexibility on long-lead layers | Converted early, or lapsing unnoticed | List every option with its trigger and expiry date (Section 6.2) |
| The risk register | Named risks, with owners | The headline risk has happened | Move it into the plan; write the shortage rule now (Section 9.3) |

The first safeguard to break is often not a buffer at all. It is the shared picture, and rumors start doing the forecasting. The seed paper adds that the same picture for everyone makes the hard trades "feel shared rather than imposed" (Section 10.2).

**What each briefing holds.** Prepare it fresh every week, and take it to each team in turn. The chapter's Meet case lists the same kind of work among its lessons. One is "close coordination between SREs, developers, product managers, and capacity planners." Another: "Outreach programs also played a role in managing customer expectations and usage" (Gordon, Kirby, Hixson et al., 2026) [7]. Four parts, in this order [argued]:

1. **The situation and its challenges.** Researched that week: the market, supply's answers, what changed and what didn't. The public record and the supply plan of record are the sources (mechanism 11).
2. **How the company is positioned.** What is confirmed, what is a named gap, what is fixed, and where finance stands. The same for every team.
3. **What it means for this team.** Its own forecast, grants, launches and risks, against that picture. This part is different for every team, and it is why the meeting is worth having.
4. **An honest brainstorm of what can be done.** Levers, trades, re-shaping, a later date, a bridge. The team says what it can give and what it can't. Nothing is promised that supply hasn't answered.

The first two parts are the same everywhere, so the picture stays shared. The last two make it the team's own, so the hard trades feel worked out together rather than imposed. Log what each session agrees, and track every workaround until it is reversed. Agents can draft the first two parts each week ([design E](#the-practices-own-designs-built-on-top)). The last two stay with people. Hold them face to face where you can. In one meta-analysis, communication raised cooperation in social dilemmas, and face-to-face talk raised it most (Balliet, 2010).

Three rules keep the safeguards honest [argued]:

1. **A draw on a safeguard is a decision, not a leak.** Each draw is logged with an owner, a reason and a date to restore it. The seed paper treats a draw on stock the same way: "a debt with a date" (Section 6.3).
2. **Safeguards are not slack.** The failure reserve stays off every reclaim and claw-back list (Section 4). Move 1's ledger keeps it on its own line for that reason.
3. **Stress the plan before it meets the shortage.** Run one hard case through it. Take fill at 60% of orders, the low end of the public reports and below the scenario's 70%. Add a four-quarter lead time, and one region lost at the peak. Then add an attack on the same night. See which safeguard breaks first. A memory twin can run this each night once it exists ([design D](#the-practices-own-designs-built-on-top)).

**Working if:** every safeguard has an owner and a size re-checked against the shortage, and every draw on one is in the log with a restore date.

### 1. Measure the memory you hold

*First month, then monthly. Owner: planning, with each service owner.*

You can't free memory you can't see. Before the shortage bites, build a **memory ledger** for the installed fleet, by shape and site [argued]:

| Line | What it counts | Why it matters |
|---|---|---|
| Installed | Memory physically in service | The ceiling |
| Allocated | Memory granted to services | What the books say is in use |
| Used | Memory a service holds resident at peak; rule 4 below says what counts | What work actually needs |
| Cold | Used, but rarely touched | Candidates for compression or a slower tier |
| Stranded | Installed, but unusable because the server's cores are full | Recoverable only by re-packing, or a memory pool shared across servers ([move 4](#4-free-memory-in-the-fleet)) |
| Reserved | Held for redundancy, maintenance, queueing headroom or attack (the security reserve) | Already netted out of practical capacity (Section 4) |
| On the shelf | Live and installed, but not granted to anyone | The working stock grants come from, defined in [tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically) |
| Out of service | Installed, but in turn-up (being brought into service) or repair | Supply on the way, not stock |

*Allocated here means granted to a service inside the company, not the maker's allocation to the company. Reserved means memory held back on purpose, not a financial reserve.*

Allocated minus used is over-held memory. It belongs on the unused line, with an owner (mechanism 4). Stranded memory is physical, so it keeps its own line in this ledger. Its cost sits on the pool's unused line [argued]. The seed paper's unallocated line is a cost term, not a physical one.

The lines reconcile in two steps [argued]. First, installed memory splits four ways: allocated, reserved, on the shelf, and out of service for turn-up or repair. Second, allocated memory splits into used at peak and over-held. Cold memory is a part of used. Stranded memory can sit inside or outside a grant, so report it beside the totals, not in them. If the first sum doesn't equal installed memory, fix the ledger before any lever is booked.

**Set the baseline before any lever moves.** When new supply stops, the use of what you own is the first lever. You can only show it moved against a baseline taken before it did. Take a dated snapshot of five ratios, by shape, site and service [argued]:

| Ratio | Formula | What it tells you |
|---|---|---|
| Allocation rate | Allocated ÷ installed | How much of the fleet is granted |
| Use rate | Used at peak ÷ allocated | How much of what is granted is touched |
| Utilization | Used at peak ÷ installed | The two together: the fleet's real use |
| Stranded share | Stranded ÷ installed | What packing, not demand, is wasting |
| Cold share | Cold ÷ installed | What could live in a cheaper tier |

Four rules make the baseline hold [argued]:

1. **Use the peak, not the average.** A memory shortfall kills a process; it doesn't just slow it. So measure used memory at a high percentile over a full business cycle, with month-end and failover in it. Here that is p99 over the quarter, the level only 1% of readings exceed ([which percentile](#which-percentile)).
2. **Normalize by the driver.** Growth hides savings. Compare memory per unit of driver, not raw totals, or a lever that worked will look like it didn't.
3. **Freeze it, and date it.** Every lever's landed GB is measured against the frozen baseline. Restate it only at a split, such as a hardware change or a change in how memory is measured (Section 5.3).
4. **Say what "used" counts.** Resident memory, plus the file cache the service needs to perform, less the cache the kernel could drop without harm. Two teams with two definitions can't share a baseline [argued].

For Service X in January 2027, invented and illustrative:

| | GB | Share |
|---|---|---|
| Installed | 6,000 | 100% |
| Allocated | 5,700 | Allocation rate 95% |
| Used at peak | 5,520 | Use rate 97%; utilization 92% |
| Over-held (allocated − used) | 180 | 3% of installed |
| Cold | 1,200 | 20% of installed |
| Not allocated: failure reserve and headroom | 300 | Kept; not a target (Section 4) |

The 180 GB over-held and the 1,200 GB cold are the numbers the 2027 timeline starts from ([the example, through 2027](#the-example-through-2027)). The 300 GB not allocated stays where it is: it is the reserve, not slack. An owner who reports over-held memory has done the ledger a favor. Treat the 180 GB as a finding, not a fault, or next quarter's reports will hide it (Section 10.4) [argued].

Then **measure the coefficient** for every memory-heavy service: memory per unit of its driver. For Service X, that is memory per GB stored, the second driver the seed paper's re-fit adds (Section 7). A service with no memory coefficient can't say what its growth costs in the scarce dimension.

**Measure cold memory before you act on it.** "Cold" needs a definition, a threshold and a safety limit. The published practice gives all three.

- **Define it by age.** Google's far-memory system, as published in 2019, counted a page as cold "when it has not been accessed for more than T seconds." At 120 seconds, it found that "32% of memory usage is cold on average" (Lagar-Cavilla et al., 2019).
- **Limit how often cold pages come back.** That system kept the promotion rate below "0.2%/min" of the working set. A page promoted back is a page that wasn't really cold.
- **Or measure the pain directly.** Meta's TMO used pressure stall information, which "directly measures in realtime the lost work due to resource shortage across CPU, memory, and I/O" (Weiner et al., 2022). It offloaded until work started to stall, then backed off.
- **Measure first, in shadow.** Run the cold-page scan for a full business cycle before you compress or move anything. Month-end and failover load touch memory that looks cold in an ordinary week [argued].
- **Control it per service.** Google's system set the threshold "in a per-job basis," and went out "in multiple stages from qualification to production." Do the same: one service, one site, then widen [argued].

Three more public figures help you size the ledger before you have your own. In one cloud, "∼50% of all VMs touch less than 50% of their rented memory" (Li et al., 2023). In one fleet, automatically sized jobs carried "a slack of just 23%, compared with 46% for manually-managed jobs" (Rzadca et al., 2020). In another, about 40% of servers were "memory-capacity bound" (Gholkar et al., 2026). These are each operator's own numbers. They show the range, not your answer.

**Working if:** a dated baseline exists for every pool. Every service over a set size reports used, cold and over-held memory against it each month. The fleet totals reconcile with installed memory.

### 2. Govern the scarce dimension

*Quarterly, with weekly decisions. Owner: the standing arbitration forum (mechanism 10), run by planning.*

- **Publish memory's price and its shadow price.** Re-weight the common unit each quarter while the shortage lasts. The seed paper calls re-weighting "a partial fix; a shadow price is the full one" (Section 6.1). Publish both, so asks heavy in memory stop looking cheap.
- **Budget memory in GB, not only in money.** While money buys little more memory, a budget in dollars no longer limits much. Give each organization a memory allocation in GB, by quarter, alongside its money budget [argued].
- **Rank the demand before cutting it.** The forum keeps a "Ranked list, cut line, decision log with overrides and brokered trades" (mechanism 10). Rank by class, for example: contractual and safety-critical first, then revenue-critical, then growth, then internal tools and batch [argued, illustrative classes].
- **Write the shortage rule now.** "Shortage rules come before the shortage" (Section 9.3). Decide who goes short first. Don't split it pro rata: rules that reward bigger orders make buyers "order more than they need to gain a more favorable allocation" [A5]. The same paper finds that rules drawing honest orders exist, and that they carry a cost of their own [A5]. See [the game underneath](#the-game-underneath-prices-queues-and-honest-asks).
- **Label memory approvals honestly.** An approval that supply hasn't answered is *uncommitted*, "a firmness class of its own" (Section 6.1). Most new memory asks start there. Say so, so holders know their odds.
- **Write the landing rule for freed memory.** "Efficiency is a funding source" (Section 9.3). In this scenario it is the main one. Agree where freed memory lands before anyone frees any (mechanism 8). "A rule agreed in advance is a contract; one proposed after the savings appear is a request" (Section 9.3).
- **Govern optimization and efficiency work as supply.** In this scenario, efficiency is the largest source of new memory. So the forum runs it like supply, not like housekeeping [argued]:
  - one pipeline of levers by stage, counted only as they land ([tool 1](#1-keep-an-efficiency-pipeline-weighted-by-stage));
  - engineering time ranked by GB freed per engineer-week, on the same list as the demand it would serve;
  - the work funded at the price it beats ([tool 8](#8-fund-efficiency-work-from-the-price-it-beats));
  - growth approved at the coefficient a team commits to ([tool 4](#4-approve-growth-at-the-coefficient-a-team-commits-to)).
- **Put the automatic rules on the agenda.** Renewals, top-ups and default shapes grant memory with nobody in the room. Review each once, and give it a shortage setting ([question the organic plan](#question-the-organic-plan)) [argued].
- **Run the forum on a pre-read.** Send the ranked list, what changed and the decisions needed two days ahead. The seed paper's test is that nobody in the room "sees their number for the first time" (Section 9.1). Mark each line as a fact, an assumption or an ask (Section 10.4). Status goes in the pre-read, and the meeting is for decisions [argued].
- **Give every cut its reasons, and a way to appeal.** A team that knows why it ranks where it does, and can challenge it, keeps working its levers. The seed paper's channel to challenge a coefficient is the pattern (Section 10.4). See [the people who carry it](#the-people-who-carry-it) [argued].

**Working if:** every memory decision appears in the forum's log, and nobody escalates by volume. Teams that free memory see it land where the rule says. Landed efficiency is reported beside new supply, in the same GB.

For a provider that sells cloud and builds AI, the hardest ranking is between the two; see [inside Kuantillion](#inside-kuantillion-cloud-customers-and-ai-competing-for-the-same-memory).

### 3. Secure what supply you can

*Annual and quarterly. Owner: supply chain, through the supply plan of record (mechanism 11).*

- **Buy forward, but only the base.** Long-term agreements are the slow layer now. The seed paper's rule fits: "send a vendor the base, hold the high as options, and keep internal padding from reaching it" (Section 6.2). In a sellers' market an option has a price. Expect to pay for it, or to hold only a best-efforts upside [argued].
- **Forecast honestly to suppliers.** Suppliers that ration also score your forecasts. A buyer whose orders run high gets discounted [argued, after the seed paper's reading of the rationing game in Section 6.2]. They check, too. In January 2026 the three large makers were reported to ask buyers for their end customers and order volumes (Nikkei Asia, via TrendForce News). Answer from the ledger.
- **Speak to each supplier with one voice.** Route every ask and escalation through supply chain, with the ranked list behind it. Teams that call a supplier directly bid against each other [argued].
- **Move the commit points.** A longer cautious lead time moves each memory commit point earlier (Section 6.5). In this scenario it moves two quarters. Put every memory order and agreement date on the commit-point map (mechanism 13).
- **Widen what you can accept.** Qualify, that is test and approve, more than one module size, supplier and server configuration, so supply can fill an order with what it has. Each qualification has its own lead time. Start before you need it [argued]. Write the substitutions down: which densities, speeds and suppliers each agreement accepts, and which machine shapes each workload class can run on (Section 6.2).
- **Keep modules uncommitted until they're needed.** Memory in the parts cage serves any platform it is qualified on. Memory built into a server serves one.
- **Chain, don't universalize.** If each workload can run on two shapes, and the pairs link into a chain, most of the benefit of total flexibility follows. "Limited flexibility (i.e., each plant builds only a few products), configured in the right way, yields most of the benefits of total flexibility," in Jordan and Graves' words [77]. The seed paper offers the read-across as an analogy, not a fleet result.
- **Re-shape the server, not only the ask.** A lower memory-per-core ratio for new standard machines saves memory across the whole fleet. Keep a separate, smaller pool of high-memory machines for the work that needs them [argued].
- **Check bandwidth before you remove modules.** Each processor reads memory through a fixed number of lanes, called channels. Fewer modules per processor can cost more than capacity. One server maker measured 69% of full memory bandwidth with 8 of 12 channels filled (Lenovo Press, vendor, August 2025). Fewer, denser modules keep every channel filled, but dense modules may be the scarcest part [argued].
- **Take supply early, in phases, for tolerant work.** The SRE book's second edition describes a phased way of delivering supply, used "to bring basic compute, power, and networking online months ahead of the traditional baseline schedule." That early capacity "carries a higher risk of localized instability or stockouts." A stockout is the moment a pool has no capacity left to hand out. The authors describe routing "workloads that are latency-tolerant or resilient to transient capacity shortfalls" to it (Gordon, Kirby, Hixson et al., 2026) [7]. In a memory shortage, the reading is direct [argued]. A server that lands partly populated, waiting for its full memory, is early-phase supply. Give it to work tagged as tolerant ([move 4](#4-free-memory-in-the-fleet)), and not to anything with a guaranteed floor. Two costs come with it. A server with empty channels has less memory bandwidth, as the bullet above shows. And filling it later takes a second drain and a second visit ([the work on the floor](#the-work-on-the-floor)). Book both before taking the early phase [argued].
- **Count retiring servers as supply.** Memory in machines due to retire is the nearest stock. Either defer the retirement, as a dated bridge, or harvest the modules for reuse. [Second lives](note-second-lives.md) sets out the gates a harvested part must pass. [The work on the floor](#the-work-on-the-floor) covers the hands it takes.
- **Read the agreement as a liability.** A long agreement turns a forecast into a liability (Section 6.2). Before signing, put nine terms in the commitment register (mechanism 11) [argued]:

| Term | What to record | Why it matters at the exit |
|---|---|---|
| Length | Start and end dates | Public reports say three to five years. That is longer than most forecasts of the shortage. |
| Minimum volume | GB per quarter, and whether it is take-or-pay | You owe it whether demand arrives or not |
| Supply commitment | GB per quarter the maker must deliver, and the remedy if it fills short | A floor binds you through the exit. Check what binds the maker during the shortage. The scenario's 70% fill is this term at work |
| Price floor | The lowest price you can pay | It is the cost of the agreement once the market falls below it |
| Price ceiling | The highest price you can pay | It is the value of the agreement while the market is above it |
| Price settlement | Fixed, banded, or settled after the term | Under post-settlement terms, "the final payment is adjusted at the end of the term to reflect prevailing market prices" (Tom's Hardware, citing DigiTimes, February 2026). The cost isn't known when the memory is used |
| Prepayment | Amount, and when it is returned | Micron says deposits return in the latter half of each term, if minimum purchases are met |
| Flexibility | How far volume can move per quarter, and the right to push out | Slips are the common miss (Section 6.6) |
| Substitution | Whether density, generation or module type can change | Demand will move during a multi-year term |

One maker's agreements were reported as "a pricing band that has a floor and a ceiling price," with payment up front (The Register, on Micron's call, June 2026). Record both ends of the band, not only the floor.

- **Know what paying more buys.** In 2026, customers reportedly offered to fund a maker's production lines and its lithography tools. A source said available capacity was "essentially zero right now" (Tom's Hardware, citing Reuters, May 2026). So more money moves share between buyers this year. It adds supply only years out, when prices may be falling. Size funded capacity as a bet (Section 6.5) [argued].

- **Size the price floor against the forecast range.** For example, if you commit to 1,000 TB a year for five years at a floor of $15 per GB, the floor is $15 million a year. If the market falls to $10 in year three, the floor costs $5 million a year more than the market for three years. All of these numbers are invented and illustrative. Compare that with what a year without the memory would have cost.
- **Don't count on the older generation.** Public reports put DDR4, the server memory generation before today's DDR5, near the end of its life at two of the three large makers (TrendForce News, January 2026). It is a bridge for platforms you already run, not a second source for new ones [argued].
- **Reuse old memory behind a new interface.** In 2026 Meta published a design that moves DDR4 modules from retired servers into new ones over CXL. CXL (Compute Express Link) is a standard for attaching memory over a server's expansion lanes. It took a custom chip and kernel work, so treat it as a multi-year lever [argued]. Kuantillion has started too. Case 3 records that it began moving older memory from retired servers into AI servers in September 2026, and that it wasn't enough ([the full case](case-kuantillion-cloud-full.md)). [Reusing old memory behind a new interface](#reusing-old-memory-behind-a-new-interface) works it through.
- **Peg each agreement to signed demand.** Tie every memory order to the declarations it serves (Section 6.4). When one launch slips, its memory can be handed to another that day.
- **Report late servers by the part that held them.** A server ships only when every part does. Add a blocking-part field to each late delivery, so memory shows up by name (mechanism 11) [argued].
- **Don't strand the other parts.** For example, if memory covers 70% of an order, the processors and boards for the rest wait in a warehouse. Push them out to match the memory you are confirmed for, inside each order's cancel window (Section 6.2). Don't release a part that is short itself, such as drives. Redirect it [argued].
- **Confirm flash and disk before a lever spends them.** Both are sold forward. One flash maker reportedly locked over a third of its next year's output in long agreements, the longest running "up to five years" (TrendForce News, May 2026). One drive maker had agreements "for calendar year '27 and one of them for calendar year '28" (The Register, February 2026). By July, another drive maker had "the vast majority of our nearline exabytes" allocated into 2028 (via Tom's Hardware). TrendForce had reported drive lead times "over 52 weeks" in September 2025. So an offload tier or a larger disk pool needs its own confirmed allocation. Put both on the commit-point map (mechanism 13). Confirm flash by class, not only in TB ([three budgets](#three-budgets-not-one)).

**Working if:** confirmed allocation is known per quarter, every gap has a date and an owner, and no order is placed after its commit point.

### 4. Free memory in the fleet

*Monthly. Owner: each service owner, with platform teams.*

In a long shortage, the fleet is the nearest memory supply. Order the levers by how fast they deliver. The published results below are each author's own, on their workloads; yours will differ. The times are this page's judgment of orders of magnitude, not sourced figures. Each lever's risk, guardrail and back-out are in [what each lever risks](#what-each-lever-risks). Read that table before you book any GB.

**First, tag latency tolerance beside criticality.** Most fleets tag services by how critical they are. In a shortage, a second tag matters as much: how much added latency a service can absorb. They are different axes. A billing pipeline is critical and tolerant. An internal autocomplete is neither critical nor tolerant. Criticality decides who goes short last. Latency tolerance decides which levers can touch a service at all [argued]. The SRE book's second edition proposes the same pair. Its first edition introduced criticality to shed load; the second adds: "you can also tag traffic originating from background updates as 'latency tolerant' to optimize resource usage" (Gordon, Kirby, Hixson et al., 2026) [7]. This page's use of the tag for memory follows from theirs.

| | Tolerates added latency | Doesn't |
|---|---|---|
| **Critical** | Settlement pipelines, backups. Compress, tier, offload, move off the peak, but never leave short | Checkout, sign-in, playback start. Keep in fast memory; free memory elsewhere; reclaim only with margin |
| **Not critical** | Batch analytics, reports, data preparation. First in line for every lever, including the preemptible class and flash | Internal dashboards, developer tools. Keep fast but small: smaller caches, fewer features at the peak |

Three rules make the tag useful [argued]:

- **Measure the tolerance; don't assume it.** Tolerance is the room between what a service promises and what it measures at its high percentile ([which percentile](#which-percentile)). For example, if a service promises 50 ms at p99 and runs at 30 ms, it has 20 ms of room. One that runs at 48 ms has almost none, however critical it is.
- **Tag the call path, not only the service.** One service can have a tolerant batch interface and an intolerant interactive one. Tag each. In the chapter's design, "Clients are responsible for understanding their needs and tagging their traffic" through context propagation such as OpenTelemetry (Gordon, Kirby, Hixson et al., 2026) [7]. Dissecting the traffic finds them ([dissect the traffic](#dissect-the-traffic)).
- **Re-check the tags with the latency review.** Tolerance changes when a design changes ([reopen the latency assumption](#reopen-the-latency-assumption)). The same two tags route disk reads by priority class ([disk access has service levels too](#disk-access-has-service-levels-too)).

**Weeks: take back what is held but not used.**
- Reclaim over-held memory: shrink allocations to used plus a stated headroom. Better still, make it automatic ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).
- Re-pack servers to release stranded memory [57].
- Retire idle services and stale caches.

**A quarter: store cold memory more cheaply.**
- **Compress cold pages.** Google's far-memory system found about a third of memory cold. It kept about 20% of that cold data in a compressed tier, "significantly cheaper (67% or higher memory cost reduction)" (Lagar-Cavilla et al., 2019). The paper put the fleet-wide result at a 4 to 5% cut in DRAM cost of ownership.
- **Offload cold memory** to compressed memory or flash. Meta's TMO "has saved between 20-32% of the total memory across millions of servers" (Weiner et al., 2022). In this scenario flash is tight too, as it was in 2026. So offloading trades one short part for another; price the flash it spends ([Case 3](case-kuantillion-cloud.md); [both at once](#when-the-flash-shortage-and-this-one-run-together)).
- **Merge small instances.** Every instance carries fixed memory for its runtime, monitoring and logging. In the chapter's Meet case, background tasks "consumed significant per-instance overhead," and "By doubling the CPU and RAM per instance, we halved our total instance count" (Gordon, Kirby, Hixson et al., 2026) [7]. Fewer, larger instances pay that overhead fewer times. Check the failure domain first: each instance now carries more traffic.
- **Know the kernel's own trade.** Its compressed swap cache states it plainly: it "basically trades CPU cycles for potentially reduced swap I/O" (Linux kernel documentation, zswap).

**Quarters: add tiers and pools.**
- **Place pages across tiers.** Meta's TPP ran within "<1%" of all-local memory, and "18% better than today's Linux" (Al Maruf et al., 2023). It needs a slower tier to place into.
- **Pool memory across servers in a CXL memory pool.** Pond cut DRAM costs "by 7% with performance within 1-5%" (Li et al., 2023). It needs new hardware (CXL), which has its own lead time.
- **Reuse memory from retired servers.** GreenSKU "reused old DRAM via CXL, and reused old SSDs" (Wang et al., 2024).

**For memory you sell: oversubscribe on a prediction.**
- **Split each virtual machine's memory in two.** Microsoft's Coach guaranteed one part and oversubscribed the rest, sized from predicted use in windows through the day. It hosted "up to ~26% more VMs" (Reidys et al., 2025). On contention it trimmed cold pages first, and migrated as a last step.
- **Give it the SRE's guardrails.** Oversubscribed memory is sold twice. Keep the guaranteed part whole, cap the share per host, and keep the migration path tested [argued].
- **Use the catalog as a lever.** Where memory-rich shapes are short, price and stock toward shapes with less memory per core. That is re-shaping, done at the catalog [argued].

**For AI serving: shrink the working set.**
- **Page the KV cache**, the memory a model uses to keep track of a conversation. vLLM reached "2-4×" throughput at the same latency by managing it like virtual memory (Kwon et al., 2023). Many serving stacks now do this by default, so check before you book it [argued]. [The lab's seat](case-kuantillion-memory-lab.md) sorts these levers by what they spend.
- **Quantize the KV cache.** Quantizing stores each number in fewer bits, giving up a little precision for memory. KIVI reported "2.6× less peak memory usage (including the model weight)" (Liu et al., 2024).
- **Quantize the weights.** GPTQ reduced weights to "3 or 4 bits per weight" with "negligible accuracy degradation" (Frantar et al., 2023). Accuracy must be checked per model and task.

**Two memories are short, and they trade.**

An accelerator holds weights and cache in its own high-bandwidth memory. The server around it holds ordinary memory. Both are short in this scenario. [Capacity planning for AI accelerators](accelerators.md) says to "Plan cache memory as its own line." In a shortage, keep two lines: one for accelerator memory and one for host memory [argued].

- **Expect less memory per accelerator.** Press reports had one accelerator maker weighing 8-layer stacks in place of 12-layer ones. Eight layers in place of twelve is a third fewer. That arithmetic is this page's (TrendForce News, October 2026, for the report). Plan the next generation's cache budget on the lower figure until the specification is final [argued].
- **Know where an offloaded cache lands.** Moving idle cache out of the accelerator frees its memory. In one open-source design it lands in host memory first, then on flash (vLLM project blog, September 2026). So it spends the other short memory. Then it spends flash, which is tight too. Size the host line before you turn it on [argued].
- **Set a retention rule for caches.** How long an idle conversation's cache is kept is a product choice. Write it down, with an owner, and price it in GB-hours [argued].
- **Pick the smaller model where it passes.** Model choice is the largest memory dial in serving. A smaller or quantized model that passes the task's own quality test frees memory on every chip it runs on [argued].
- **Separate training from serving.** Training holds memory for a job's whole run and can wait in a queue. Serving holds it per conversation and can't. When memory is short, the ranked list can delay training before it sheds serving [argued]. That holds for a run's start, and for experiments. A large run in flight stalls whole if part of it is preempted [argued].
- **Give training its own memory line.** Training holds host memory for data loading and shuffling, beside the accelerator's own. Ask each large run for both figures at intake [argued].
- **Price the checkpoint.** A run on preemptible memory, which can be taken back at short notice, loses its work since the last checkpoint, its last saved state. Set the checkpoint interval from the interruption rate, and count the redone work in the run's cost [argued].
- **Expect more host memory per accelerator.** TrendForce expects processors per accelerator to move "from a traditional ratio of 1:4 or 1:8 to approximately 1:1" as agent workloads grow (TrendForce, July 2026). More processors in an accelerator host means more ordinary memory in it [argued].
- **Know every tier a cache can land on.** One vendor names accelerator memory, "system RAM", "local SSDs" and shared storage. In 2026 it added "an Ethernet-attached flash tier optimized specifically for KV cache" (NVIDIA, vendor, March 2026). Every tier below the first spends host memory or flash. Both are short here.
- **Price a dropped cache in accelerator time.** When accelerator memory runs out, "the system must discard KV cache and rerun prefill computation" (TrendForce, July 2026). So cache memory trades against compute. Put both sides in the retention rule [argued].

Four rules keep these honest [argued]:

1. **Book each lever as supply, in stages.** A lever planned isn't memory delivered. Book it by stage: candidate, qualified (measured in shadow, not a part approved for a server), rolling out, landed ([tool 1](#1-keep-an-efficiency-pipeline-weighted-by-stage)). The stages are this page's, after the seed paper's supply stages (Section 6.7). Score it promised against actual, like any supplier (Section 6.7 and Section 9.2, mechanism 11).
2. **Record it and restate the coefficient when it lands.** Compression or tiering changes memory per GB stored. Log it in the discontinuity register (mechanism 6). Then "restate the coefficient series on the new basis" (Section 5.3). Otherwise next year's forecast counts the saving twice, or not at all. Reclaim is different. It changes supply, not the coefficient, so log it but don't restate for it (Section 5.3).
3. **Pay the owner.** Freed memory lands where the landing rule says (mechanism 8). If the team that freed it sees nothing, the next lever doesn't get built.
4. **Book the flash each lever spends.** Record its space, its reads and its endurance (flash wears out after enough writes) beside the GB it frees. Price them at flash's own shadow price ([flash in 2027–28](#flash-in-2027-28-the-same-problems-harder)).

**Working if:** GB freed per lever, planned against landed, is reported monthly, and landed memory shows up in the allocation.

### 5. Shape demand

*Monthly, at intake. Owner: consuming teams, with planning.*

- **Re-shape before you cut.** Ask which part of the working set really needs fast memory. The paper's advice is to question the assumption, not the total (Section 6.1). The industry is doing this at the largest scale. TrendForce reported providers weighing less HBM for their own chips ([the public record](#what-the-public-record-says-as-of-december-2026)).
- **Ask about memory first.** It is the slowest attribute now. "Ask for slow attributes first" (Section 9.3). Every intake asks for the memory coefficient and the driver forecast before cores.
- **Trade what isn't short for what is.** CPU and network are available, so spend them first: compression and recomputing spend CPU. Offloading spends flash, which is tight too, so it comes after them [argued].
- **Reopen designs approved when memory was cheap.** Latency targets, cache sizes, redundancy and "everything in fast memory" were set under other prices. Ask engineering teams to re-test them, and make it pay ([reopen the latency assumption](#reopen-the-latency-assumption)) [argued].
- **Make product choices visible.** Retention periods, cache sizes, replica counts and context windows all set memory. Put their memory cost in front of the product owner who sets them [argued].
- **Clear trades between teams.** A team with spare memory and short of cores meets one with the opposite. The paper's example is exactly this trade (Section 6.4).
- **Move work to where memory is.** Shift stateless work across regions or time. Stateful work like Service X moves slowly (Section 6.4). The SRE book's second edition describes tooling that can "steer new workloads or relocate existing ones toward ample supply and away from hotspots," and "trigger moves automatically" to "prevent stockouts" (Gordon, Kirby, Hixson et al., 2026) [7]. Automate the moves that are safe, and keep the stateful ones on the forum's list [argued].

The product dials, and the question to ask at intake [argued, illustrative]:

| Product choice | How it sets memory | Question for its owner |
|---|---|---|
| Retention period | Data kept is data indexed and cached | What breaks if this is 90 days, not 365? |
| Cache size and time-to-live | A cache holds what it is told to keep | What hit rate do you need, and what does the last point cost? |
| Replica count | Each replica holds a full copy | Which replicas serve reads, and which only wait? |
| Freshness target | Fresher results mean more held in memory | Would users notice one minute, not one second? |
| Context window | A longer context is a larger cache per conversation | What share of requests use the full window? |
| Idle session time | An idle session still holds its cache | How long before an idle session is dropped? |
| Launch scope | Every region launched holds its own working set | Can the launch start in fewer regions? |

A study of one company's caches found that "TTL is an important and sometimes defining parameter of cache working sets" (Yang et al., 2020). So a time-to-live is a memory decision, and it has an owner.

Hit rate against cache size is a curve, not a line. The first GB removed may cost almost nothing, and the last may cost most of the hits. Measure that curve for each large cache before you cut it. Then cut to the knee, not to a target [argued].

Show each owner the dial's cost in GB and in the common unit, at the shadow price. A product owner who sees that one more year of retention costs a launch can choose [argued].

**Working if:** intake asks arrive with a memory coefficient, and the ranked list, not the loudest team, decides who waits.

### Dissect the traffic

*Extends move 5: shape demand class by class.*

The SRE book's second edition puts the key observation plainly: "these latency and availability requirements are properties of specific traffic to the service, not the service overall" (Gordon, Kirby, Hixson et al., 2026) [7]. A service's traffic isn't one stream. It is a mix of classes with different memory costs and different tolerances, and an average hides all of them. Split it, measure memory per request in each class, and the levers stop being general [argued].

The mix is often not what owners assume. On one large network on 2 December 2025, people generated 47% of HTML requests and non-AI bots 44%; AI bots averaged 4.2% over the year (Cloudflare, provider's account, December 2025). A service's own share will differ. The point is to measure it.

Split along these axes:

| Axis | The question | What it can reveal |
|---|---|---|
| Caller | Who sent it: a product, an internal service, a partner, a crawler, a health check, a retry? | Traffic nobody would pay for at the peak. The seed paper's grain problem asks the same: who caused the load (Section 5.1) |
| Interactivity | Is a person waiting for the answer? | Batch-like work riding an interactive path. Move it to a batch tier or off the peak |
| Latency tolerance | How much slower could it be? | See the tags in [move 4](#4-free-memory-in-the-fleet) |
| Criticality | What happens if it fails? | See the tags in [move 4](#4-free-memory-in-the-fleet); the SRE book carries it on every request ([overload and retries](#overload-and-retries)) |
| Freshness | How stale may the answer be? | Answers that can come from a cheaper, slower store, or be recomputed instead of kept |
| Reuse | How often is the same data asked for? | A hot head worth keeping in memory, and a cold tail worth tiering. Web requests have long been found to follow a Zipf-like popularity curve (Breslau et al., 1999) |
| Size and time in system | How much memory does one request hold, and for how long? | A few large or slow requests holding most of the memory in flight: long contexts, big uploads, slow clients |
| Time and place | When and where does it peak? | Work that could move off the coincident peak, or to another region |

**How to do it** [argued]:

1. **Sample requests with their labels.** Caller, interface, size, duration and result. A small sample at the peak is enough to start.
2. **Price each class in memory.** Use the four parts ([pick the driver](#pick-the-driver-memory-actually-follows)): in-flight memory is rate times time in system, plus each class's share of the cache.
3. **Rank the classes by memory at the peak,** not by request count. A class with few requests can hold the most memory.
4. **Tag each class** with its latency tolerance and criticality ([move 4](#4-free-memory-in-the-fleet)).
5. **Match each class to a lever,** and give the lever an owner.
6. **Measure again** after the lever lands, against the baseline (move 1). The chapter's own example of the stakes: "Running a query every minute versus once a day can alter capacity costs by an order of magnitude without impacting business outcomes" (Gordon, Kirby, Hixson et al., 2026) [7].

For example, invented and illustrative: Service X's peak traffic splits like this.

| Class | Share of requests | Share of peak memory | Tolerance | Lever |
|---|---|---|---|---|
| Product reads, a person waiting | 60% | 55% | Low | Keep in fast memory |
| Internal analytics scans | 8% | 20% | High; batch-like | Move to a replica, off the peak |
| Retries | 10% | 8% | None needed | Retry budget at one layer |
| Partner polling | 12% | 7% | High; freshness of minutes | Longer interval, or push instead of poll |
| Crawlers and health checks | 10% | 10% | High | Serve from a cheaper tier, or rate-limit at the peak |

The scans are 8% of requests but 20% of peak memory: they sweep data through the cache and evict what product reads need. Moving them off the peak, budgeting retries and slowing the polling touch 35% of peak memory without touching a single person's request. How much of that is freed depends on each lever, and is measured after it lands.

## Making efficiency the real supply

*Part 2, continued: the tools behind the moves. Extends moves 2 and 4: govern the scarce dimension, and free memory in the fleet.*

If efficiency, reuse and re-shaping are the real supply, run them like supply. A supplier has a pipeline, commitments, a price and a scorecard. Efficiency work usually has none of these. It lives in engineering backlogs, and it is counted only after it lands. In a long shortage, that is too late to plan with [argued].

Everything in this section is this page's proposal, built from the seed paper's mechanisms. The figures are invented and illustrative, except where a source is named [argued].

### 1. Keep an efficiency pipeline, weighted by stage

The seed paper suggests treating a sales pipeline as a declaration register, "with stages and historical win rates by stage" (Section 12). Do the same with memory you plan to free. Give each lever a stage, and count only part of what it promises until it moves on.

| Stage | What it means | Counted at (illustrative) |
|---|---|---|
| Candidate | Someone thinks it will free memory | 25% |
| Qualified | Measured in shadow; the GB is known | 50% |
| Rolling out | Live on some services, with a date for the rest | 90% |
| Landed | Freed, and given to someone by the landing rule | 100% |

Start with these weights. Replace them with your own record after two quarters: what share of each stage actually landed, and how late. That is the same promised-against-actual score the paper applies to suppliers (Section 9.2, mechanism 11).

For Service X at the end of the first quarter of 2027:

| Lever | GB promised | Stage | Counted (GB) |
|---|---|---|---|
| Reclaim over-held memory | 180 | Rolling out | 162 |
| Compress cold pages | 400 | Qualified | 200 |
| Shorten one cache's time-to-live | 200 | Candidate | 50 |
| Cut a retention period from 365 to 180 days | 300 | Candidate | 75 |
| **Total** | **1,080** | | **487** |

The pipeline promises 1,080 GB. The weighted count is 487 GB, close to the 480 GB gap. Only 180 GB is rolling out or landed.

Give each line its dependencies as well: the release it rides, the drains it needs, the flash it must confirm, and who owns each. A lever's date is the date of its latest dependency [argued].

### 2. Size the bridge from what is committed, not what is promised

The bridge covers the gap until efficiency lands. Size it from the levers that are rolling out or landed, not from the weighted total. For X: 480 GB gap − 180 GB rolling out = 300 GB of bridge. That is the 300 GB the old machine supplies in the timeline below. As each lever moves to *landed*, shrink the bridge and bring its retire date forward [argued].

### 3. Post a standing price for freed memory

Teams free memory when it pays them. Post a standing price for every GB freed and landed: the shadow price from the lever ladder. Pay it in memory, not money, since money is what stopped working [argued].

A simple split: the team that frees memory keeps half for its own growth, and the forum ranks the other half. That is a landing rule agreed in advance (mechanism 8). The kept half is a dated credit: a first claim on the shelf, good for a stated time. It is not memory left idle in the grant, so the claw-back rule doesn't sweep it [argued]. For Service X, the split gives X 90 GB of its own 180 GB. The forum ranks the other 90 GB, and grants it back to X, whose dated gap ranks first. So all 180 GB counts toward X's gap in the 2027 timeline. Had another claim ranked higher, X's bridge would be 390 GB, not 300 GB. All figures are invented. The split also guards against efficiency booked as savings, one of the failures listed below. One published design goes further: a marketplace where teams trade quota among themselves [18]. It is a preprint, and it covers internal teams only.

**Don't ratchet the reward.** If freed memory lowers a team's next grant by the same amount, its best move is to hide the next lever (Weitzman, 1980). Carry the kept half across the annual plan [argued].

### 4. Approve growth at the coefficient a team commits to

A team that asks for growth at today's memory coefficient carries today's waste into next year. Ask instead for a coefficient target, with a date. Approve the growth at the target. Hold the difference as a dated contingency [argued].

For example, if X's growth needs 1.6 TB at today's coefficient, X can commit to a 7% lower one by the third quarter. Then approve 1.6 × 0.93 ≈ 1.49 TB firm. Hold about 0.11 TB as a contingency, released only if the target slips. Then the efficiency is X's own commitment, and the forum can see it. Efficiency committed this way still earns the standing price when it lands (tool 3). Otherwise teams keep their levers out of the commitment [argued]. Restate the target when a change outside the team moves the coefficient, and log who caused it (mechanism 6).

### 5. Hold a re-shaping review for every large ask

Re-shaping means asking which part of a working set needs fast memory. Make that a short, standard review for every ask above a set size. The output is a re-shaped ask, split by tier [argued]:

| Question | If yes | Where it goes |
|---|---|---|
| Is this data read in every request? | Keep it in fast memory | Ordinary memory |
| Is it read rarely, but must answer quickly? | Compress it | A compressed tier |
| Is it read rarely, and can wait? | Move it off memory | A slower memory tier, or flash, priced at flash's shadow price |
| Can it be recomputed more cheaply than held? | Recompute | CPU, which isn't short |
| Is it held for a user who has gone idle? | Drop it after a set time | Nowhere: free it |
| Is the same data held more than once? | Share one copy | Fewer replicas or a shared cache |

The review takes the ask, not the team, as its subject. It should take less than an hour, and its record goes to the forum with the ask.

### 6. Count retired memory as inventory, by grade

Every server that retires is a memory delivery, if someone collects it. Give harvested modules a grade, and book them as supply [argued]:

- **Grade A:** fits live servers of its own generation. Stock their spares to the floor first, then fill their empty channels.
- **Grade B:** older or mixed. Use as a slower tier, behind CXL, where the platform supports it ([reusing old memory](#reusing-old-memory-behind-a-new-interface)).
- **Grade C:** clean, but an odd size or speed. Use only as like-for-like spares for the older platforms that take it.

Track the harvest yield: GB recovered per server retired. [Second lives](note-second-lives.md) sets out the tests a part must pass first.

### 7. Lend memory with a recall date

Teams hold memory for peaks they may not hit this quarter. Let them lend it to the forum, with a recall date and notice. The forum gives it to the next team on the ranked list, as a loan. The lender keeps its claim. The borrower knows the date [argued]. A recall date needs a reason: a recorded peak or a dated declaration. Without one, the memory is over-held, and tool 9 applies [argued].

This is the seed paper's brokered trade (Section 6.4), with a date added. It turns over-held memory into memory in use, without asking anyone to give up a claim. That matters more than it looks. People ask more to give up what they hold than they would pay to get it (Kahneman, Knetsch and Thaler, 1990). A loan sidesteps the loss [argued].

### 8. Fund efficiency work from the price it beats

Efficiency work costs engineers. Compare its cost per GB freed with the bridge and the spot market, not with zero. In the lever ladder's invented figures, compression costs $4 per GB a year, against $9 for the bridge and about $10 for the spot market. A project that frees 400 GB a year, at $4 per GB, is a $1,600-a-year supply line against $3,600 for the same GB bridged. Staff the cheapest supply first [argued]. The SRE book's second edition asks for the same accounting, with four costs side by side: "resource costs," "engineering costs," "inflexibility costs" and "unreliability costs." It asks teams to "Frame all capacity projects by their return on investment" (Gordon, Kirby, Hixson et al., 2026) [7].

### 9. Claw back unused memory onto a shelf, automatically

Asking teams to give memory back works once. A standing rule that returns it on its own works every week. It is both an incentive and a tool: teams release early to keep credit, and returned memory sits ready for any product [argued]. The SRE book's second edition lists the same move among its programs for stranded capacity. "Leveraging automation and investing in control plane work allows us to dynamically downsize and upsize workloads to ensure we are not wasting limited resources" (Gordon, Kirby, Hixson et al., 2026) [7].

The seed paper already uses a clock for unused claims: "a configured launch's grant lapses if its date passes unconfirmed" (Section 9.3). Apply the same clock to memory already granted [argued]:

- **The trigger.** Memory allocated above used-at-peak plus the stated headroom, for eight weeks in a row, is due back. Used-at-peak is the baseline's figure: the peak over a full cycle, not the eight weeks' own. The service owner proposes the headroom, with its reason, and the forum records it [argued].
- **Notice and recall.** The holder gets two weeks' notice. After return, it can recall the memory within a grace window of four weeks, illustrative, if a recorded peak arrives. After the window, it asks again through the ranked list, with its release on record.
- **The shelf.** Returned memory goes onto a shelf: a stock of installed, unclaimed memory, one per shape and site. It isn't new hardware, just memory nobody holds. It stays installed, so it can be granted again in hours, not quarters.
- **First source.** The forum grants from the shelf before it grants new supply. Each grant follows the ranked list.
- **Credit for early release.** A team that releases before the trigger keeps the half from tool 3. A team whose memory is clawed back keeps less, for example a quarter. That gap is the incentive.
- **Exemptions, written down.** The failure reserve, the security reserve, buffers with an owner, launches with a dated declaration, and recorded seasonal peaks are exempt. Everything else is in scope.
- **Trigger on need, not on touch.** A cache or a managed heap fills whatever it is given, so its used memory equals its grant. For those services, add a second trigger: a cold share above a set level for eight weeks (move 1). A collector walks its heap, so a page scan can read a managed heap as hot. For those, use the live set after a full collection. Otherwise the rule never fires where the most memory sits [argued]. For a capacity cache, the second trigger opens a review. It doesn't return memory on its own ([what each lever risks](#what-each-lever-risks)).
- **Lend during the grace window.** A recall can't be honored from memory already granted away. Until the window closes, shelf memory is lent with a recall date (tool 7), or runs work that can be stopped. Grant it firm only afterwards [argued].
- **Count what can be placed.** Returned memory comes back in slivers across many machines. Count the shelf in the largest units it can place, by shape and site. Leave the slivers on the stranded line until a re-pack joins them [argued].
- **Keep it working while it waits.** Shelf memory is installed and powered. Let lower-priority work use it until it is granted, as the preemptible class does ([rule 5](#ten-rules-for-the-trade-off) of the trade-off).
- **Report it weekly.** GB on the shelf, GB returned, GB granted, and how long memory waits on the shelf.

The shelf moves a grant, which is a claim on memory. It doesn't move bytes. Reclaiming idle pages inside a grant is move 4's job.

The seed paper sets three rules for any automated sweep, and they apply here. It "should follow the landing rule (mechanism 8) and honor any right of recall (Section 10.4)." It should "log each reclaim like an override." And it warns that "a harsh reclaim" brings hoarding back (Section 9.3). So keep the penalty small: a clawed-back team keeps a quarter, not nothing. The quarter is illustrative [argued]. The SRE chapter describes one such sweep, for "inactive or expired ML quota credits" (Gordon, Kirby, Hixson et al., 2026) [7].

**The shelf is a working stock, and it is busy.** It isn't only where claw-backs land. Every grant flows through it [argued]:

| Into the shelf | Out of the shelf |
|---|---|
| New capacity, once turn-up is complete and it is live but not yet granted | Grants, in ranked-list order |
| Claw-backs under the rule above | Loans, with a recall date (tool 7) |
| Voluntary releases | Trades the forum brokers |
| Harvested memory, once accepted and live | |

In inventory terms, the shelf is working stock, not safety stock. Three things are not on it, and each keeps its own line [argued]:

- **Capacity still in turn-up.** Until it is live, it is supply on the way, not stock (see [the work on the floor](#the-work-on-the-floor)).
- **Reserves.** The failure reserve is held back by design (Section 4). It is never granted from the shelf.
- **Buffers.** A buffer is held on purpose against forecast error, with an owner and a size ([buffers and reserves](concept-buffers-and-reserves.md)). Keep it apart, or it quietly empties into grants.

In netting, the shelf is what's "on hand". Each cycle, "supply planners take approved demand, subtract what's on hand, on the way, on order or due back from reclaim, and add back what's scheduled to retire" (Section 6). Memory due back under the claw-back rule is "due back from reclaim", with its date.

**Measure the flow, not only the level.** A busy shelf can look empty at any moment and still move a lot of memory. Track GB in, GB out and how long memory waits, by shape and site. Memory that waits for weeks is in the wrong shape or site, or nobody needs it. Each of those is a finding for the forum [argued].

For example, in March 2027 another product's 500 GB passes its eight weeks and goes onto the shelf. Service X isn't in this sweep: it released its 180 GB before any trigger, and kept its credit. The forum lends the 500 GB to the top of the ranked list until the grace window closes, then grants it. All figures are invented.

Two cautions. A claw-back counted as supply must actually happen. The seed paper warns that "A reclaim that doesn't happen, or a decommission that slips, becomes a shortage that looks like a supply failure" (Section 6). And automatic return only redeploys memory across products that share a shape and a site. Across shapes, it still needs the floor work below.

### 10. Catch memory regressions before they spend the supply

In a normal year, a release that needs 5% more memory per unit of work is absorbed. Headroom takes it, and next quarter's order refills the headroom. In a shortage, neither is there. A regression is a supply loss, at the shadow price. It can quietly undo a lever that already landed [argued].

Unexpected circumstances make it worse. Failovers, cold starts, month-end and a live peak run code paths that ordinary days don't. A regression that hides on a normal Tuesday shows up as out-of-memory kills on the worst night.

Small regressions matter at scale. Meta's FBDetect, as published in 2024, caught "regressions as small as 0.005% in noisy production environments." Its authors say it catches, each year, "regressions that would have wasted millions of servers if left undetected" (Yoon et al., 2024). In 2026 Meta described agents that produce "a pull request to fix forward the regression automatically" (Meta, provider's account, April 2026). Both are about compute and power more than memory, but the method carries over.

What to do [argued]:

- **Give every release a memory budget.** Pre-launch tests report memory per unit of driver, beside latency. The seed paper's sources already reuse their ratios in "pre-launch performance testing and A/B testing" (Gordon, Kirby, Hixson et al., 2026) [7].
- **Gate on money, not only percent.** A release that raises the coefficient past a threshold needs an owner and a price: GB times the shadow price. Set the threshold in money, as the seed paper suggests for re-fits (Section 5.2). Otherwise it rolls back, or fixes forward on a date.
- **Watch the peak in the canary.** Compare used memory at a high percentile between canary and control, not only averages and latency.
- **Test the unusual paths.** Run failover, cold start and the peak shape in the test plan. That is where a regression hides.
- **Include the platform.** Runtime, library, kernel and agent upgrades change memory use too. Put them through the same gate as application code.
- **Book what ships.** A regression that ships is a negative lever. It comes off the pipeline's landed total (tool 1). Its cost goes on the line of the team that shipped it, like a bridge. A platform regression is the platform's, not the service's [argued].

For example, Service X's compression lands 400 GB in the third quarter. Then a library update adds 6% to memory per GB stored. On 5,520 GB used at peak, the January figure, for simplicity, that is about 330 GB: most of what compression freed, and over two-thirds of X's 480 GB gap. Nobody notices until the next peak. All figures are invented.

### 11. Re-set internal service levels, inside the public promise

Most services promise more to each other than the company promises its customers. That gap is deliberate. The SRE book's advice: "Using a tighter internal SLO than the SLO advertised to users gives you room to respond to chronic problems" (Jones et al., 2016). An SLO (service level objective) is the target a service sets for its own reliability or speed. A two-year shortage is a chronic problem. Some of that room can be spent for memory, without touching the public promise [argued].

Internal service levels hold memory in four ways:

| Internal target | How it holds memory | Relaxed, it frees |
|---|---|---|
| Availability, through redundancy | Surviving the loss of *k* of *n* domains takes *n*/(*n*−*k*) times peak (Section 5.2) | The extra copies |
| Latency | Fast targets keep everything in fast memory | Room to compress, tier or shrink caches |
| Freshness | Short staleness limits need more replicas and larger caches | Replicas and cache |
| Batch deadlines | Tight deadlines run work at the peak | Room to move work off the peak, onto spare memory |

For example, invented and illustrative: an internal service runs across four failure domains and survives the loss of two. That takes 4 ÷ 2 = 2.0 times its 300 GB peak: 600 GB. Survive the loss of one instead, and it takes 4 ÷ 3 ≈ 1.33 times: 400 GB. That frees 200 GB, a third of what it held. During maintenance on one domain, it then survives no further loss.

The SRE book's second edition frames the stack the same way: "your total effective SLO and capacity are derived from the combination of all components in the stack" (Gordon, Kirby, Hixson et al., 2026) [7]. The public promise still has to hold. Services in a chain multiply their availabilities, if they fail independently. Three internal dependencies at 99.99% each give about 99.97%. A public 99.9% allows 0.1 points of failure, and those three spend 0.03 of it. The service's own failures, its releases and its other dependencies must fit in the other 0.07. Relax one dependency to 99.95%, and the three spend 0.07. That leaves 0.03 for everything else.

One published rule of thumb is stricter. For a service to meet its target, "critical dependencies must offer one additional 9 relative to your service" (Treynor et al., 2017). A 99.95% dependency under a 99.9% promise breaks it. So this tool is for two cases only. The first is a dependency that isn't critical: the caller can cache, degrade or retry later without it. The second is a level far above the extra nine.

The product also flatters a shortage. Dependencies short of the same memory fail together, not independently [argued].

**Redundancy beyond what the target needs.** This is the availability row of the table above, worked through. Many designs approved in normal years carry more fault tolerance than their own targets require. Nobody chose too much. Each layer added its own safety, and memory was cheap [argued]:

- **It stacks across layers.** Storage replicates, the service replicates on top, and a second region copies both. Hixson and Guliani's storage example multiplies 1.2 for RAID5, 1.3 for overhead and 2 for a second site: 3.12 bytes per byte stored (Section 6.3) [6]. Each factor was reasonable alone. In-memory caches, hot standbys and warm copies in other regions stack the same way.
- **Hot where warm would do.** A hot standby holds its full memory all day. A warm one holds less and starts in minutes. If the target allows minutes of recovery, the hot copy is more than it needs.
- **Spares per cell, not pooled.** Each cell keeping its own spare holds more memory than one pooled spare across cells (Section 6.3).
- **Two losses where one would do.** The seed paper notes that *k* is set "often to cover one planned maintenance plus one unplanned loss" (Section 5.2). Surviving one loss meets the same target only if planned maintenance stays off the peak, or repair takes hours.

The test is simple to state. For each design, compute the availability its redundancy actually delivers, and compare it with the target it serves. The excess is memory. Then ask who set that target, and when.

For example, invented and illustrative: a cache holds 1 TB of data per region. It keeps three replicas, 3 TB, and a hot standby region with three more: 6 TB for 1 TB of data. Its target allows a ten-minute failover. Two replicas, plus a warm standby that rebuilds from storage in that window, might need about 2.5 TB. That frees about 3.5 TB. Check the rebuild first: a capacity cache rebuilt from storage loads the store underneath it ([what each lever risks](#what-each-lever-risks)).

**Rules for spending it** [argued]:

1. **Start with dependencies that aren't critical.** If the caller can do without a service for a while, its level is not in the chain. Then do the chain arithmetic for the rest, and keep the extra nine.
2. **Start with what over-achieves.** "Users build on the reality of what you offer, rather than what you say you'll supply" (Jones et al., 2016). A service far above its target holds memory for reliability nobody asked for.
3. **Agree it with the internal consumers.** An internal target is a promise too. Someone may have built on it.
4. **Never relax durability or security.** Lost data and breaches don't come back when the shortage ends.
5. **Date it, and watch the public signal.** Each relaxed target is a workaround with a restore date, tracked until it is reversed. If the public error budget starts to burn, restore first and ask later. Error budgets come from the SRE book (Alvidrez, 2016, with a section by Mark Roth).
6. **Log it as a decision.** The forum records what was relaxed, the GB it freed and the margin it spent. The business sets availability targets, not the planner: "The business or the product must establish the system's availability target" (Section 10.2) [79].

### 12. Question isolation that strands memory

Isolation is a best practice for good reasons: bulkheads, cells, separate pools for production and the rest, guaranteed resources, dedicated hosts, no memory shared between tenants. Each one also keeps its own headroom. Headroom in separate pools doesn't pool. In a shortage, some isolation costs more memory than the risk it removes [argued]. The SRE book's second edition names the same tension. Its section on traffic management says it is "sometimes contradicting the suggestions we make in 'Capacity Isolation and Failure Domains.'" It weighs the two. "*Partitioning* offers simplicity and strict isolation at the expense of higher resource costs." By contrast, "*Shared environments* with criticality offer greater efficiency but require more sophisticated traffic management techniques." In the shared setup, the resources that give high-priority traffic its redundancy can "also serve lower-priority traffic on a best-effort basis" (Gordon, Kirby, Hixson et al., 2026) [7].

The published evidence is old but plain. Borg's authors found that "segregating prod and non-prod work would need 20–30% more machines in the median cell," and that "using smaller cells would require significantly more machines." Some users still "petitioned to use dedicated machines or cells" [17]. The seed paper gives the reason (Section 6.3); [tool 13](#13-pool-quota-and-know-when-pooling-breaks) sets out the theory. AWS's guidance on cells says the same from the other side. How you define cell boundaries "has a profound impact on the resiliency, cost, and architecture of your workload" (AWS Well-Architected).

| Isolation practice | Why it's there | What it costs in memory | In a shortage [argued] |
|---|---|---|---|
| Separate pools for production and the rest | Noisy neighbors, safety | Each pool carries its own headroom | Share machines, with priority and preemption. Let other work fill production's headroom as the preemptible class ([rule 5](#ten-rules-for-the-trade-off)) |
| Many small cells | A small blast radius | Spare memory in every cell | Keep the cells; lend their spare memory across cells with recall ([tool 7](#7-lend-memory-with-a-recall-date)). Don't shrink cells now |
| A dedicated pool per team | Ownership and predictability | Stranded memory, no pooling | Merge pools whose only reason is ownership. Keep budgets and usage reports separate on shared machines |
| Guaranteed resources for everything | Predictable performance | Memory reserved but idle can't be borrowed. Kubernetes' Guaranteed pods "may not acquire resources beyond their specified limits" | Keep it for critical, latency-intolerant paths. Let tolerant work burst ([move 4](#4-free-memory-in-the-fleet)) |
| Dedicated hosts | Compliance, licensing, security | A whole host's memory for one tenant | Keep it where a rule requires it. Review it where it was a preference |
| No memory shared between tenants | Side channels: VMware turned off page sharing between VMs by default for security reasons | Duplicate copies of the same pages | Keep it off between tenants. Within one trust boundary, the security team decides |

**Rules for questioning isolation** [argued]:

1. **Sort each boundary by its reason:** security and compliance, blast radius, performance, or habit. Security and compliance stay. Habit goes first.
2. **Never trade security isolation for memory.** As with durability (tool 11), a breach doesn't come back when the shortage ends.
3. **Replace isolation with priority where you can.** Shared machines with preemption give other work production's headroom without touching production. That is how Borg, as published in 2015, shared cells [17].
4. **Keep the blast radius; share the headroom.** Cells keep their failure boundaries and their reserves. Their spare memory is lent with recall, or runs work that can be stopped ([tool 7](#7-lend-memory-with-a-recall-date)). It is never granted from the shelf.
5. **Separate the books, not the machines.** Teams can keep their own budgets, ledgers and usage reports on shared hardware.
6. **Re-check failure domains after any merge.** A merged pool is a larger failure domain ([what each lever risks](#what-each-lever-risks)).

### 13. Pool quota, and know when pooling breaks

This is pooling of quota among tenants, not the CXL hardware pooling of move 4. The second edition of the SRE book describes the resource pooling system Google runs for its own services (Gordon, Kirby, Hixson et al., 2026) [7]. It is the fullest published account of pooling at scale that this page found, and it bears directly on a shortage. This tool credits the chapter for its design and figures. It then sets the chapter beside the older theory and other published pools. The reading for a memory shortage is this page's [argued].

**Why pooling is the cheapest memory there is.** The chapter's starting point is that "it is vastly more efficient to run a shared system with many users and plan based on their aggregate behavior." The alternative is an isolated system for each user's own peak. Consumers peak at different times, so "a provider can provision for the peak of the summed demands, rather than the sum of their individual peaks." In its worked example, three services promised 20 units each need 60 if provisioned apart, but only 48 pooled. In the authors' systems, provisioning for the peak of sums "saves substantial resources (in our systems, approximately 5–20%)" (Gordon, Kirby, Hixson et al., 2026) [7].

**The idea is old, and so is its condition.** Pooling is the same economy as a shared warehouse:

- **Inventory theory.** Eppen showed in 1979 that centralizing stock cuts expected cost when demands are not perfectly correlated [81]. For *n* identical, uncorrelated demands, pooled safety stock grows with √*n*, not *n* (seed, Section 6.3).
- **The condition.** Joe Weinman, whose work the SRE chapter cites for this math, puts it plainly: "the assumption of workload independence is a key one" [83].
- **The tails.** Correlation and heavy tails erode the gain [82]. A pool sized on calm years is sized on the wrong tail.
- **Power, too.** Google studied power in warehouse-sized fleets (Fan, Weber and Barroso, 2007) [86]. Achieved peak fell 7–16% short of the theoretical peak per cluster, and almost 40% for whole datacenters. The bigger the aggregate, the more the peaks cancel.

The rule for a shortage follows from the condition [argued]. Pooling pays in proportion to how independent the tenants are. A shortage is a time when that independence is tested.

**The design, mapped to this page.** The chapter's pool hands quota to service accounts as their use grows:

| In the chapter [7] | In this page |
|---|---|
| A pool of quota, distributed automatically as usage increases | The shelf, granting from a working stock ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)) |
| Each account's ceiling, "that limits its maximum quota" | A grant cap, and a claw-back trigger |
| Optional static commitments that "set a floor, guaranteeing access to resources for high-priority jobs" | Floors on the ranked list, the protected row |
| Oversubscription: "selling more logical capacity than there is physical capacity based on historical usage patterns" | Oversubscribing sold memory on a prediction ([move 4](#4-free-memory-in-the-fleet)) |
| Unused resources kept committed "for a set period before releasing them to minimize the impact of cold starts and recurring traffic spikes" | The eight-week trigger before a claw-back. The chapter gives no length for its period |
| Scaling limits that "prescribe a capacity buffer to hold in foundational services," then halt and alert so SREs can "throttle traffic or find additional resources" | A floor protecting the layer everything else stands on, and the trade-off routed to the forum |

The chapter also makes the point about hoarding: "easy access to capacity when it's needed reduces the incentive for teams to hoard resources they are not currently using" (Gordon, Kirby, Hixson et al., 2026) [7].

**Other public pools, and what they share.** The chapter's system is one of several published designs. Each is the same idea with different knobs:

| System | What is pooled | Guarantee | How others borrow | How it is taken back |
|---|---|---|---|---|
| Borg, Google (Verma et al., 2015) [17] | Machines in a cell | Each task's limit, for production work | As published, the Borgmaster estimated each task's use and reclaimed "the rest for work that can tolerate lower-quality resources." About 20% of the workload "runs in reclaimed resources in a median cell" | Lower-priority tasks are killed or throttled |
| Overcommit by peak prediction, Google (Bashir et al., 2021) [85] | Each machine's capacity, beyond the sum of limits | Tasks' limits, as predicted peaks | Overcommit "where the sum of resources allocated to the tasks on a machine exceeds its physical capacity," because, the paper's body says, "tasks generally do not peak at the same time." It raised usable CPU "by 10-16%" | Predicted peaks keep it rare; errors are counted |
| Twine, Meta (Tang et al., 2020) | Machines across a region | Per-entitlement capacity | It converted "siloed pools of customized machines" into "a large-scale shared infrastructure with fungible hardware." One control plane manages "one million machines" in a region | The control plane moves work between machines |
| Kueue, Kubernetes project | Quota among queues in a cohort | Each queue's nominal quota | Queues in a cohort "can borrow unused quota from each other," up to a `borrowingLimit`. A `lendingLimit` caps what each queue lends | `reclaimWithinCohort` lets a pending workload preempt borrowers |
| YARN Capacity Scheduler, Apache Hadoop | Cluster capacity among queues | Each queue's capacity | "Free resources can be allocated to any queue beyond its capacity." A maximum capacity "limits the elasticity" | Preemption of containers from queues over their guaranteed share |
| Harvest VMs, Microsoft Azure (Ambati et al., 2020) | Unallocated resources on each server | A minimum size | A Harvest VM "grows and shrinks according to the amount of unallocated resources at its underlying server." It reached regular VMs' compute "at 91% lower cost" | It shrinks as the server fills. The paper predicts survival as an objective, for example that "65% of the Harvest VMs will survive more than a week" |
| Coach, Microsoft Azure (Reidys et al., 2025) | Each VM's memory, split in two | The guaranteed part | See [move 4](#4-free-memory-in-the-fleet) | See [move 4](#4-free-memory-in-the-fleet) |

Each row describes the system as its paper or documentation published it, at that date. The figures are each team's own, in their own fleets. They are not a forecast for anyone else's.

**Seven knobs every pool has.** Read across the table, the same settings recur [argued]:

1. **Floor.** What a tenant is guaranteed, whatever others do.
2. **Ceiling.** The most a tenant may hold, borrowed or not.
3. **Lending limit.** How much of its unused floor a tenant lets others use.
4. **Borrowing limit.** How far past its floor a tenant may go.
5. **Hold before release.** How long unused quota stays committed before it returns to the pool.
6. **Oversubscription ratio.** How much more is sold than exists, set from history.
7. **Reclaim.** Who gives memory back when the pool runs short, how fast and with what notice.

**And one limit no knob changes: placement.** Quota is a number; memory is on a machine. Count a pool's lendable memory in units that can be placed, as the shelf does ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).

**Four windows, four names.** Each one answers a different question [argued]:

- **The trigger period** (tool 9): how long a grant sits unused before it is due back. Eight weeks here.
- **Notice** (tool 9): how long the holder has before the return. Two weeks here.
- **The grace window** (tool 9): how long after the return the holder can still recall it. Four weeks here.
- **The hold before release** (this tool): how long a quota pool keeps unused quota with a tenant. It does the trigger period's job inside a pool. The chapter gives no length for it; set your own.

The shelf and a quota pool also hold different memory. The shelf holds memory nobody claims. A pool lends memory someone claims but isn't using now.

**The knobs exist in the kernel.** On Linux, a quota pool's floor and ceiling have counterparts in control groups. The kernel's documentation describes them in a few words each:

| Pool knob | Control-group setting | The kernel's description |
|---|---|---|
| Floor | `memory.min` | "Hard memory protection." |
| A floor others may borrow under pressure | `memory.low` | "Best-effort memory protection." |
| Borrowing limit | `memory.high` | "Memory usage throttle limit." |
| Ceiling | `memory.max` | "Memory usage hard limit." |

Past the throttle limit a group slows down. At the hard limit it meets the out-of-memory killer. So set a borrower's throttle limit well below its hard limit: it should slow before it dies [argued]. The same documentation offers `memory.reclaim`, "a simple interface to trigger memory reclaim in the target cgroup." That is how a loop takes cold pages back without a kill. `memory.pressure` "shows pressure stall information for memory," the signal Meta's TMO used.

In normal years these are tuned for use. In a shortage, they are tuned for the stockout. Both columns are this page's illustration, not any operator's settings [argued]:

| Knob | Normal years, typically [argued] | A memory shortage [argued] |
|---|---|---|
| Floor | Many services hold one | One per kind of demand, set in the annual plan (rule 1). Above those, only the top rows hold more; the rest borrow |
| Ceiling | Generous | Tied to the grant cap, and lowered down the ranked list |
| Lending limit | Open | Foundational layers never lend their buffer |
| Borrowing limit | Open | Capped for memory, because borrowed memory comes back by killing processes |
| Hold before release | One setting for the fleet | Short for batch, long for latency-sensitive work (move 4's tags) |
| Oversubscription ratio | From last year's history | Set for memory apart from CPU, from history that includes shared-driver days |
| Reclaim | Preempt the lowest priority | Preempt only borrowers tagged as tolerant, with notice; never a floor |

**Where a shortage presses on it.** The chapter names the risk itself. If "every product or service tries to use all of its capacity at the same time, there may not be enough physical capacity to meet the demand." That is a stockout, and pooling "requires services to have *stockout resiliency*, meaning they can withstand short periods without enough physical capacity" (Gordon, Kirby, Hixson et al., 2026) [7]. A shortage raises that risk in four ways:

1. **Correlated peaks undo the pooling gain.** The peak of sums is lower only while peaks don't coincide. A shared driver, such as one AI launch, a live event or a region's failover, makes them coincide. Then the peak of sums climbs back toward the sum of peaks (Section 6.6). The chapter's advice on uncertainty applies. Run scenarios "to explore which elements of your forecast are correlated and which can be treated as independent." It adds: "Centralizing inventory should make you consider the correlation of demand factors between your services" (Gordon, Kirby, Hixson et al., 2026) [7].
2. **Memory stockouts fail harder** ([which percentile](#which-percentile)). So oversubscribe memory less than CPU, and test which services really have stockout resiliency.
3. **The hold before release becomes a lever.** A shorter hold frees memory sooner, but brings back the cold starts and spikes the hold was there to absorb. Set it per service class, not fleet-wide.
4. **The halt-and-alert moments multiply.** When foundational layers run near their buffers, every limit reached is a trade-off between throttling and finding more. Decide in advance, on the ranked list, which services may still grow (move 2).

**A worked example.** The numbers are illustrative. Five services share a memory pool. Each is promised a peak of 200 TB.

| | TB |
|---|---|
| Sum of the promised peaks, if provisioned apart | 1,000 |
| Peak of the summed demand, last year | 850 |
| Pool size: that peak plus a 50 TB buffer | 900 |
| A shared driver: three services at their peaks together (3 × 200) | 600 |
| The other two, pulled up by the same driver (2 × 170) | 340 |
| Demand on that day | 940 |
| Short | 40 |

Last year pooling saved 15% (850 against 1,000), inside the chapter's range. On the shared-driver day, the peak of sums was 94% of the sum of peaks. The buffer was sized for a 0.85 world.

Three responses, in order [argued]:

1. **Before the day: size on the shared-driver case.** Model the coinciding peak, not last year's. Here that is 940 TB plus a buffer, or a decision to accept a known stockout.
2. **On the day: reclaim from the tolerant first.** Say 60 TB of the 940 is batch work inside those services, tagged as tolerant and running on borrowed quota. Preempt 40 TB of it, with notice. The floors of the top rows are not touched.
3. **After the day: re-set the knobs.** Lower the borrowing limits of the services that drove the peak. Record the new ratio as a fact about the pool.

**Watch the pooling ratio,** this page's name for it. Divide the peak of summed demand by the sum of individual peaks, each week [argued]. Near 0.8, pooling is paying. A climb toward 1 means tenants are moving together, and the buffer is thinner than it looks. Add two more signals: the TB lent out that would have to come back in a stockout, and the hours of stockout in the week. They belong on line 9 of the weekly dashboard, beside the shelf.

**Time zones are a pool too.** The chapter shows usage by continent following local time, so "the sum of individual continental peaks is much higher than the maximum simultaneous global demand" (Gordon, Kirby, Hixson et al., 2026) [7]. In a shortage, work that can move between regions should follow the night ([move 5](#5-shape-demand)). Stateful work, and work tied to where users are, can't. The chapter also names the pitfall: "reclaiming *all* stranded capacity, which causes outages (not just delays) for lower-priority work during peak hours." Its rule is "to provision for the combined peak load of both latency-sensitive and latency-tolerant traffic" [7]. A claw-back that ignores it trades a memory gap for an outage.

**Where pooling should stop.** Pooling and isolation pull against each other ([tool 12](#12-question-isolation-that-strands-memory)). Some public accounts move the other way under pressure. Meta has described moving AI training "from a model of scheduling globally fungible resources to pre-regionalized capacity contracts" (Rai, Ho and Huang, 2024) [31]. The reading here [argued]: pool what is independent, and contract what moves together. A training fleet that peaks with one launch gains little from a pool, and can drain it.

**Working if:** pooled memory is oversubscribed at a ratio set for memory, not borrowed from CPU. Floors exist only where rule 1 puts them. The pooling ratio is watched weekly. Every service that relies on the pool has shown it can ride out a short stockout.

### Starting in the first 30 days

One calendar, for the steps before the moves, the moves and the tools:

1. **Week 1.** Brief every team the same way, and announce the hold ([re-baseline](#first-re-baseline-the-plan)). Build the memory ledger for the ten largest memory users (move 1). Tag each with its latency tolerance beside its criticality (move 4).
2. **Week 2.** Take the dated snapshot. List what can't move. Name an owner and a size for every safeguard ([the safeguards](#then-re-check-the-safeguards)). List every efficiency idea as a pipeline line, with a stage and an owner. Build the flash ledger by class beside the memory one ([flash in 2027–28](#flash-in-2027-28-the-same-problems-harder)).
3. **Week 3.** Post the standing price and the half-and-half split. Agree the landing rule, the shortage rule and the claw-back rule in the forum, with the largest holders in the room. List every rule that grants memory without a person ([the organic plan](#question-the-organic-plan)).
4. **Week 4.** Restart the forecast from the snapshot. Hold the first re-shaping reviews, and size the bridge from what is rolling out. Turn on the memory gate for releases (tool 10). Run the stress case once. Test one degradation knob, end to end ([degrade on purpose](#degrade-on-purpose)).

The calendar needs a keeper [argued]. In week 1, the sponsor names a program lead and signs a one-page charter. In week 2, the lead opens one log for risks, issues, assumptions and dependencies. In week 3, it publishes who decides what, beside the rules. In week 4, it issues the first status page, and holds a readiness review before the degradation test. See [running the response as a program](#running-the-response-as-a-program).

## The example, through 2027

*Applies the moves and tools to Service X, quarter by quarter.*

Invented and illustrative. Service X enters 2027 with 6 TB of installed memory and a 480 GB gap from the second quarter.

| Quarter | What happens | Memory |
|---|---|---|
| Q1 | X builds its memory ledger. It finds 3% of its 6 TB over-held, and 20% cold. It starts testing compression. | Gap known: 480 GB from Q2 |
| Q2 | The confirmed 1.12 TB arrives. Reclaim shrinks over-held allocations. One old machine, of an older 400 GB shape, stays past decommission, as a dated bridge. After its own failure reserve it supplies 300 GB. | 180 GB reclaimed + 300 GB bridged = 480 GB |
| Q3 | Compression lands. Half of the cold 20% is eligible: 600 GB, stored at 3 : 1 in 200 GB. The bridge retires on its date, set after compression's first quarter-end peak. | 180 + 400 = 580 GB, 100 GB to spare |
| Q4 | X logs the change in the discontinuity register and restates its coefficient. The spare 100 GB lands where the landing rule says. | Memory per GB stored falls about 7% on the January base (400 of 6,000 GB). The 180 GB reclaim isn't in it: reclaim changes supply, not the coefficient (Section 5.3). |

- The bridge is costed and dated before it starts. Its power and reliability penalty sits on X's line.
- In 2028, X's next order is sized on the restated coefficient. It asks for less, and its forecast record with supply improves.
- Every number here is invented to show the shape. The compression ratio and the eligible share are assumptions to test, not results.
- X's levers here spend CPU and a bridge, not flash. Had X offloaded instead, its flash ask would be three lines ([who runs out first](#who-runs-out-first)).

## What each lever risks

*Extends [moves 2 and 4](#the-response-in-five-moves): what each lever spends besides memory.*

Every lever spends something that isn't memory. Know what, and how to back out, before you book the GB [argued]. The published figures are each author's own.

| Lever | What it spends | What can go wrong | Guardrail | Back-out |
|---|---|---|---|---|
| Reclaim over-held memory | Headroom | Out-of-memory kills at the next peak | Shrink to used plus a stated headroom; keep the failure reserve whole (Section 4) | Raise the limit; minutes |
| Claw back onto the shelf | The holder's headroom, and its trust | A peak arrives after the memory is granted away; teams touch memory to keep it | Lend during the grace window; trigger on cold share too; honor recall | Recall from the shelf; hours |
| Re-pack servers | Migration effort | Noisy neighbors; a fuller failure domain | Hold spread across failure domains as a hard rule | Re-spread; days |
| Compress cold pages | CPU, and latency on a cold read | Hot pages compressed; stalls at peak | A promotion-rate limit; pressure alerts per service; a cap on the compressed pool | Turn off per service; minutes |
| Offload to flash | Flash, which is tight too; its endurance; read latency | Worn drives; a burst of page reads when cold pages turn hot at failover | Cap write rates; TMO notes "SSDs have limited write endurance," and found about 1 MB a second safe for its drives | Turn off per service; minutes |
| Move an AI cache to a flash tier | Write-class flash, and its endurance fastest of all | Drives worn out in months; a tier sized on space alone | An endurance budget per drive; stripe only what is disposable | Shorten retention; minutes |
| Stretch drives past their plan | Failure margin, spares and repair hours | A cohort fails together; a firmware fault strikes at a fixed age | Firmware baseline first; Case 3's cohort cap | Replace on the original date |
| Shrink a cache | Hit rate, and the reads below it | Misses fall through to flash and disk; slow cold starts; rebuilds starved | Declare the extra reads; check flash and disk headroom by priority class first | Restore the cache size; minutes |
| Tier to slower memory | Latency for some workloads | A few workloads slow down a lot | Find the outliers first, and exempt them | Move the workload; hours |
| Pool memory across servers (a CXL memory pool) | A shared device | One pool failure reaches many servers | Keep pools small; count a pool as a failure domain | Slow: it is hardware |
| Reuse old modules | Error rate | More memory errors and repairs | Test, track each module, use error correction and page offlining | Pull the module |
| Relax an internal service level | Margin between internal and public promises | The public promise breaks; an internal consumer had built on the old level | Chain arithmetic first; agree it with consumers; never durability or security | Restore the level; minutes to days |
| Merge isolated pools | A larger blast radius; noisy neighbors | One pool's failure or overload reaches more work | Never merge across security boundaries; priority and preemption; re-check failure domains | Split again; days |
| Bridge past decommission | Power, space, repair effort, and spares for an old platform | Failures rise; its position and power were promised to arriving hardware; the bridge never retires | A retire date and an owner before it starts (Section 6.4). Check the position, firmware support and spares first | Retire on the date |

Three published results set expectations:

- **Tiering has outliers.** In one study, hardware-managed tiering cost "no more than 5% degradation for more than 82% of workloads." A few outliers lost up to 34%, until an allocator cut that "from above 30% to below 6%" (Zhong et al., 2024).
- **Tighter limits need not mean more failures.** The fleet that halved its slack also cut the number of jobs badly hit by out-of-memory kills "by a factor of 10" (Rzadca et al., 2020). It did that with automatic sizing, not manual limits.
- **Memory errors are common, and they recur.** A field study of one large fleet found error rates "orders of magnitude higher than previously reported," with over 8% of modules affected each year. It found errors "dominated by hard errors" (Schroeder et al., 2009). A module with an error history is likely to err again.

**The rule for the reserve.** Memory held for the loss of a failure domain is not over-held. Practical capacity already holds it back (Section 4). No reclaim target may reach into it [argued].

**The rule for stacking.** Levers stack badly. A service that is compressed, tiered and packed tight has spent its headroom three times. Add one lever at a time, and re-measure after each [argued].

**The rule for back-out.** Every back-out in the table needs the freed memory back. Once that memory is granted away, "minutes" becomes a recall from the shelf. So lend a lever's GB with a recall date until it has held through one full peak ([tool 7](#7-lend-memory-with-a-recall-date)). Grant it firm only afterwards [argued].

**What the shortage does to operations** [argued]:

- **Count kills.** Out-of-memory kills per service per week are the plainest sign a lever went too far. Put them beside latency in every lever's back-out test [argued]. Log who set each lever's target. Kills from a target the forum set are the forum's decision to review, not the service's miss [argued].
- **Spares are stock too.** Replacement modules come from the same short supply. Size the spares pool before anyone harvests it, and watch repair times as a signal.
- **Smaller machines change failure domains.** For example, if new servers carry less memory, a service needs more of them. Re-check how much one failure takes out.
- **Plan for a stockout.** Pooled services need to ride out a stockout ([tool 13](#13-pool-quota-and-know-when-pooling-breaks)). Decide now what each service sheds when memory can't be had. How, in [degrade on purpose](#degrade-on-purpose).
- **Know which kind of cache you are shrinking.** The SRE book separates two kinds. With a latency cache, "the service can sustain its expected load with an empty cache." A service with a capacity cache "cannot sustain its expected load under an empty cache" (Ulrich, 2016). Shrinking the first costs latency. Shrinking the second costs capacity, and it shows at the next restart [argued].
- **Write the ramp into the back-out.** After a restart the cache is empty. The same chapter's advice is to "slowly increase the load" (Ulrich, 2016). Restoring a cache's size takes minutes. Warming it takes longer, so plan the ramp [argued].

### An attack in a crunch

The same holds for security. A denial-of-service attack in a shortage lands on thinner headroom, and autoscaling can't buy memory that isn't there. A rented burst may sit in the ranked list's row with no guaranteed floor ([is renting insulation?](#is-renting-insulation)) [argued].

The scale is public. One large network provider mitigated 935 attacks above 1 Tbps (a trillion bits a second) in the first half of 2026, after "a +519% quarter-over-quarter surge." It notes that "A 100 Mbps attack is enough to overwhelm a server or website" (Cloudflare, provider's account, August 2026). Media, production and publishing drew the most of its mitigated web attack traffic. That is the streaming service's industry ([Case 2](#a-streaming-service-in-this-shortage-case-2)).

**Attacks spend memory, not only bandwidth** [argued]:

- **Connections and requests in flight.** Per-flow memory is the arrival rate times the time in system ([the four parts](#pick-the-driver-memory-actually-follows)). A slow attack that holds connections open multiplies the time, and so the memory.
- **Caches.** Requests built to miss, such as unique query strings, evict the cache. The misses fall through to flash and disk, at their priority ([spinning disk](#spinning-disk-the-last-step-down)).
- **Protocol state.** Some attacks aim at memory itself. In 2024, CERT/CC described HTTP/2 frames that "will be appended to the header list, causing an out of memory (OOM) crash" in servers that set no limit (CERT/CC, 2024). Header limits and patch levels are part of the memory plan.
- **Degradation as a target.** An attacker who can push a service into a degradation stage ([degrade on purpose](#degrade-on-purpose)) has switched features off for everyone. Limit how fast automation may change stage, and keep the declaration with the forum [argued].
- **Retries.** Clients and services that retry on error add their own load on top of the attack.

The levers make it worse. A cache trimmed to save memory has less to burn through. A claw-back that left a service at its peak plus a thin margin leaves nothing for a flood.

**What to do** [argued]:

1. **Name a security reserve,** sized per service with security engineering. Keep it off every reclaim and claw-back list, like the failure reserve. The SRE book's second edition warns against the obvious mistake: "don't assume low utilization indicates waste. For instance, DDoS mitigation systems may appear idle, yet they deliver critical business value during an incident" (Gordon, Kirby, Hixson et al., 2026) [7].
2. **Absorb at the edge,** where an attack costs bandwidth, not origin memory. Know your mitigation provider's capacity and contract terms.
3. **Cap per-flow memory directly.** Connection limits, timeouts, request-size limits and admission control protect memory before the kernel has to.
4. **Protect the caches.** Normalize cache keys, cache negative results, and limit the rate of unique misses.
5. **Rehearse it.** Add an attack at the peak to the stress case ([the safeguards](#then-re-check-the-safeguards)).
6. **Decide what sheds first.** The shortage rule says which services degrade first under attack, before it happens (Section 9.3). The stages are in [degrade on purpose](#degrade-on-purpose).

## Degrade on purpose

*Extends moves 2 and 4, and the safeguards: memory a service can give back on cue.*

The SRE book's second edition gives the planning reason. The demand forecast is the "unconstrained capacity plan"; the plan of record (PoR) is what supply allows. "If your supply PoR falls short of your unconstrained forecast," the chapter's layered demand model shows "which noncritical features to degrade or what traffic to shed" (Gordon, Kirby, Hixson et al., 2026) [7]. In this scenario, that gap is the memory gap.

Graceful degradation means a service runs on purpose with less, doing a smaller job instead of failing. In normal years, it is an emergency brake. In a memory shortage, it is also supply. Memory a service can give back on cue is what covers a stockout, a lost region or an attack at the peak [argued]. This section treats it that way: planned, tested, booked and watched.

### Who gives memory back first

Several parts of this page hold memory that can come back tonight. Rank them once, so nobody has to on the night [argued]:

1. **A named event draws its own reserve first.** A lost failure domain draws the failure reserve. An attack draws the security reserve. Nothing else may, and each draw is logged with a date to restore it ([the safeguards](#then-re-check-the-safeguards)).
2. **Then the shelf.** Memory nobody holds ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).
3. **Then work that can be stopped.** Lower-priority work running on shelf memory, and loans whose terms allow recall on a recorded peak ([tool 7](#7-lend-memory-with-a-recall-date)).
4. **Then borrowers in a quota pool,** the tolerant first, with notice ([tool 13](#13-pool-quota-and-know-when-pooling-breaks)).
5. **Then the degradation stages,** Light, Region and Stress ([set out below](#three-stages-set-in-advance)), counted at tested TB: the memory a drill has shown each stage frees.
6. **Never:** the floors of the top rows (the memory guaranteed to the highest-ranked work), durability, and security isolation.

The slow sources are not on this list. Levers, bridges and purchases work in weeks. The forecast-error buffer isn't either: it covers a forecast that ran low, at the next grant, not a bad night.

### Shedding is not degrading

The SRE book separates the two. "Load shedding drops some proportion of load by dropping traffic as the server approaches overload conditions." "Graceful degradation takes the concept of load shedding one step further by reducing the amount of work" each request needs (Ulrich, 2016).

The chapter calls these "crumple zones": parts of a service built to give way first, as a car's front crumples to protect the cabin. It asks for a "degradation profile." Its recipe: "calculate how much the service slows down, determine when users will actually notice, and establish whether the system goes completely dark or suffers catastrophic data loss" (Gordon, Kirby, Hixson et al., 2026) [7]. The table of memory modes below is a degradation profile in that sense. The idea has an academic name too: *brownout*, which dims optional content to keep the core of a cloud application up under load (Klein et al., 2014).

For memory, the difference matters [argued]:

- **Shedding frees memory in flight.** Fewer requests means fewer buffers and connections. It frees nothing that is resident.
- **Degrading can free resident memory.** A smaller cache, fewer precomputed results or a smaller model gives back memory the service holds all day.

Ulrich's chapter also warns that "graceful degradation shouldn't trigger very often—usually in cases of a capacity planning failure or unexpected load shift" (Ulrich, 2016). A shortage is both, for many months. So the advice bends [argued]. Degradation becomes a mode the forum schedules, not only an alarm a server trips.

### What the public record shows

- **Feature knobs at Meta.** Meta's Defcon, as published in 2023, let product teams "define feature knobs that represent degradation capabilities." In overload, operators could "gradually disable less-critical features in order to reduce resource demand." It used four levels; level 4 is normal, with all knobs off. Target savings were 5%, 10% and 20% of a product's demand, from small load spikes to rare emergencies such as global outages. The authors found "5–20% of savings to be a sweet spot" (Meza et al., 2023).
- **Measured savings were small, and differed by product.** In a region-drain test with level-2 knobs on, measured savings were "3.2% for Feed, 2% for TAO, 8% for Memcache, and 6% for Graph Search" (Meza et al., 2023). The paper reads these as each product's own level-2 target, not as a shortfall. Those are resource savings in general, not memory alone.
- **It was tested on a schedule.** "We execute a Defcon service test on 100% of users quarterly." Each team also tests at limited scale "at least once every three months" (Meza et al., 2023).
- **Shed the speculative first.** Netflix described splitting playback requests into those a user starts and pre-fetches made while browsing. Pre-fetches "only get excess capacity." Under injected faults, "user-initiated requests maintain a 100% availability and only prefetch requests are throttled" (Mendiratta et al., 2024, provider's account).
- **Build the knobs before the crisis.** In the chapter's Meet case, the team built playbooks "to degrade gracefully by reducing video or audio quality, or dropping video entirely, if demand exceeded supply." "Building these control knobs in advance allowed us to make reasoned compromises before a crisis forced our hand" (Gordon, Kirby, Hixson et al., 2026) [7]. Jennifer Mace's "generic mitigations," which the chapter cites, are the same habit for outages.
- **Measure every shed.** The chapter: "Always measure when demand shaping occurs, as it forms a critical part of the feedback loop that helps your business assess the value of that shed work" (Gordon, Kirby, Hixson et al., 2026) [7].
- **Measure goodput, not throughput.** AWS defines goodput as "the subset of the throughput that is handled without errors." It favors "the predictable provisioned workload over the unpredictable workload," and warns that "the act of shedding load isn't free" (Yanacek, 2019, provider's account).
- **If you don't choose, the node does.** Kubernetes is a widely used system for running software in containers, grouped into pods. Each pod states the memory it requests. Under memory pressure, its agent on each machine, the kubelet, evicts first the pods whose usage exceeds their requests, by priority. If the kernel runs out first, it kills by a score set from each pod's class. Best-effort pods score 1000; guaranteed pods score -997 (Kubernetes documentation).

### Ways to degrade memory

Each mode spends something users or other teams will notice. The figures for any one service are its own to measure [argued].

| Mode | Memory it frees | What users notice | Back-out |
|---|---|---|---|
| Pause pre-fetch and speculative work | Buffers and results computed before anyone asks | A slower first click | Minutes |
| Pause analytics and batch replicas | Their whole footprint | Later reports | Minutes; catch-up takes longer |
| Shrink a latency cache | Cache memory | Slower high percentiles; more reads on flash and disk | Minutes to resize; longer to warm |
| Shorten context or batch for AI serving | KV cache | Shorter conversations, or a longer queue | Minutes |
| Turn off personalization or ranking features | Feature and embedding stores | Less relevant results | Minutes to hours |
| Serve a smaller or quantized model | Weights | Lower quality, to be checked per task | Hours |
| Drop to one fewer in-memory replica | A replica's memory | Less room for a failure | Never below the failure reserve |

Two limits apply. A **capacity cache** can't be shrunk as a degradation mode, because the service can't carry its load without it. And the last row may never reach the failure reserve ([what each lever risks](#what-each-lever-risks)).

### Three stages, set in advance

Borrow Defcon's shape, sized to this page's cases [argued]. Not every edge case is provisioned for ([the safeguards](#then-re-check-the-safeguards)). So decide in advance what gives when one comes. The names avoid clashing with the automation levels in Part 5.

| Stage | Trigger | Target, share of a product's memory |
|---|---|---|
| Light | A demand spike, or a delivery that slips by weeks | 5% |
| Region | A region lost beyond what the failure reserve covers, or a quota pool's stockout ([tool 13](#13-pool-quota-and-know-when-pooling-breaks)) | 10% |
| Stress | A region lost and an attack at the peak, as in the stress case ([the safeguards](#then-re-check-the-safeguards)) | 20% |

A quarter's allocation that lands short is not a trigger. That is a re-baseline (see the last rule of this section).

The forum declares the stage, with an end date or an end condition, and tells product owners that day. Each product then owes its target from its own knobs, without a meeting. Where a product has already landed levers, the forum may lower its target. A flat share taxes the teams that freed memory first [argued]. When a stage ends, tell the same owners that day, and say what their give-back covered [argued]. Inside a product, low criticality and high latency tolerance go first (move 4's tags). The forum may exempt the top rows of the ranked list by name. Their floors are never touched.

**Freed memory helps only where it sits.** A knob frees memory on the machines the service runs on. It covers that service's own failover first. Another service gets it only if it can be placed there. And memory a runtime has freed is not always returned to the system at once. So test the whole path in the drill: the knob, the memory returned, and the other work placed [argued].

### A worked example

The numbers are illustrative. One product holds 400 TB of memory. Its targets are 20 TB at Light, 40 at Region and 80 at Stress.

| Stage | Knobs added | Declared TB | Tested TB |
|---|---|---|---|
| Light | Pause pre-fetch (12); pause analytics replicas (8) | 20 | 17 |
| Region | Shrink the latency cache (15); shorter AI context (5) | 40 | 31 |
| Stress | Personalization off (25); a smaller model (15) | 80 | Not yet tested |

Cumulatively, Light declares 20 TB and tests at 17 (pre-fetch gave 9, analytics 8). Region declares 40 and tests at 31 (the cache gave 10 of 15, context 4 of 5). The Stress row is untested, so it counts as nothing.

Book 31 TB of contingency, not 80 [argued]. Like the efficiency pipeline, count only what has been proven ([tool 1](#1-keep-an-efficiency-pipeline-weighted-by-stage)). Defcon reports what its tests measured, product by product.

![Three rising steps: Light, with a target of 5% of a product's memory; Region, 10%; and Stress, 20%, each with its trigger. Below, one product holding 400 TB declares 20, 40 and 80 TB by stage. It tests at 17 and 31 TB, and the Stress stage is not yet tested. Illustrative.](figures/case4-degrade-stages.svg)

*Illustrative.* Each stage has a trigger and a target, set in advance. Only tested give-back counts: here 31 TB, not the 80 declared.

### Rules for degrading in a shortage

1. **Book degradation as contingency, by tested TB.** Report it as a memo line beside the security and failure reserves. It is memory in use, already counted as allocated, so keep it out of the ledger's sum. It is not freed memory, and no plan may spend it in advance [argued].
2. **Test every knob on a schedule.** "the code path you never use is the code path that (often) doesn't work" (Ulrich, 2016). Quarterly, at least, as the Defcon paper reports. Rank the engineering time for knobs and drills on the forum's list, like efficiency work (move 2). Contingency nobody funds gets declared, not built [argued]. Put each drill on the program calendar, with a date and an owner. Hold a readiness review before a stage is declared for the first time ([running the response as a program](#running-the-response-as-a-program)) [argued].
3. **Choose the victim before the kernel does.** Set requests, priorities and classes so the eviction order is the ranked list. Otherwise the node chooses by usage over request.
4. **Shed the speculative first.** Pre-fetch, crawlers and retried batch go before anything a person started.
5. **Don't count a lever twice.** A cache already shrunk as a lever can't shrink again as a knob. Re-check the stacking rule ([what each lever risks](#what-each-lever-risks)).
6. **Make degraded answers final.** A degraded response must not invite a retry. Say so in the response ([overload and retries](#overload-and-retries)).
7. **Know where the public promise sits.** Degrade inside the internal service level first ([tool 11](#11-re-set-internal-service-levels-inside-the-public-promise)). Past it, tell customers before they find out. Agree in advance who sends that notice, and what it says. Nobody should draft it on the night [argued].
8. **Keep a fast way out.** The SRE book's advice: "Design a way to quickly turn off complex graceful degradation or tune parameters if needed" (Ulrich, 2016).
9. **Watch how long a stage lasts.** "Monitor and alert when too many servers enter these modes" (Ulrich, 2016). A stage held for a quarter is no longer degradation. It is the plan: take it into the re-baseline and tell product owners [argued].

**Working if:** every large service has tested knobs for each stage. Contingency is booked at tested TB. The eviction order matches the ranked list. No stage has stayed on for a quarter without a re-baseline.

## The people who carry it

*Extends [moves 1 and 2](#the-response-in-five-moves), [the tools](#making-efficiency-the-real-supply) and [the stages](#degrade-on-purpose): how the response lands on the people asked to run it.*

Every move so far asks someone to do something that feels unsafe. Report memory you over-hold. Lend what you may need. Accept a lower rank. Whether people do it turns less on the rule than on how the rule is run [argued]. The seed paper calls this "the room around the math" (Section 10).

### What pressure does to people

Seven published findings follow, each from another setting. None studied capacity allocation. The reading for a memory shortage is this page's [argued].

| Finding | Where it was shown | In a memory shortage | What answers it here |
|---|---|---|---|
| Scarcity narrows attention | In experiments, "scarcity changes how people allocate attention," which helps explain over-borrowing (Shah, Mullainathan and Shafir, 2012) | A team short this week draws on a reserve, or skips a drill | A draw is "a debt with a date" ([the safeguards](#then-re-check-the-safeguards)). The forum keeps the long view a squeezed team can't |
| Holding raises the price | People asked far more to give up a good than others would pay for it (Kahneman, Knetsch and Thaler, 1990) | An owner defends a grant it wouldn't ask for today | Loans with recall, and the kept half (tools 7 and 3). Neither asks anyone to give up a claim |
| Hoarding isn't only calculation | In a supply-chain experiment where hoarding was "never rational," some players still hoarded and over-ordered (Sterman and Dogan, 2015) | Padding survives a ranked list that no longer rewards it | Treat some padding as fear, not as a game. Show each week that returned memory came back when it was needed |
| Threat tightens control | Organizations under threat tend to narrow their information, centralize control and fall back on habit (Staw, Sandelands and Dutton, 1981) | Decisions drift up to a few leaders, and the briefings thin out | The weekly briefing, and overrides made in the forum, on the record |
| Talking raises cooperation | Across 45 effect sizes, communication raised cooperation in social dilemmas. Face-to-face talk did most (Balliet, 2010) | A loan agreed across a table that no form produced | Team-by-team briefings, held in person where you can |
| A fair process earns commitment | People commit to a decision they dislike when they believe the process was fair (Kim and Mauborgne, 1997) | A team below the cut line still pulls its levers | Reasons with every ranking, and a way to appeal |
| Speaking up needs safety | Psychological safety is "a shared belief held by members of a team that the team is safe for interpersonal risk taking." In 51 work teams it went with learning (Edmondson, 1999) | An owner reports over-held memory, or a lever that failed | Findings, not faults: forecast error "treated as data, not fault" (Section 10.4) |

### Four tests of a fair cut

Health systems ration care in public view, and one framework from that field travels well. Daniels's "accountability for reasonableness" asks four things of any limit: public reasons, relevant reasons, a way to appeal, and enforcement (Daniels, 2000; Daniels and Sabin, 2008). Applied to the forum [argued]:

1. **The reasons are public.** Each ranking sits in the log with its reason and what it displaced (rule 3).
2. **The reasons are ones a loser can accept.** Rank by class and stated cost, never by who asked. The re-shaping review judges the ask, not the team (tool 5).
3. **A loser can appeal, and sometimes wins.** The seed paper's channel to challenge a coefficient is the pattern. A consumer who can challenge, "and sometimes wins, trusts the rest of the bill" (Section 10.4).
4. **The rule binds the strong too.** The company's own AI pays the shadow price (rule 2). An executive's override is logged with the displaced claim. Planning's own buffer is a signed line (Section 10.3).

A place on the ranked list also reads as a ranking of teams. Say plainly that it ranks asks, for one quarter. Then credit the givers by name: report GB lent and freed by team, beside the gap. Tool 3 pays in memory; this pays in standing [argued].

### Company level, and product area

The company sees one fleet. A product area sees its launch, its users and its people. Both views are true, and the forum is where they meet. Four habits keep that meeting workable [argued]:

- **One carrier per product area.** A named person brings the area's case in, and takes each decision back with its reasons. The seed paper calls this translating (Section 10.4).
- **Hear the displaced team first.** The executive who signs an override hears the team it moves down before signing. Nobody sees their number for the first time in the room (Section 9.1).
- **Escalate on new facts only.** An escalation that repeats an ask, louder, returns to the forum as it came. One that brings a new fact is heard that week.
- **Ask for the worst number first.** People pass bad news on slowly (Rosen and Tesser, 1970). So the chair opens with what got worse. A gap reported early is credited, never punished.

### The hallway, logged

Much of a shortage is settled between two people who trust each other. For example, invented: one owner lends 20 TB for three weeks, and another moves a launch ten days. This is the good side of the work, and it is the seed paper's brokered trade (Section 6.4). Don't forbid it. The seed paper's warning is about the record: "log every trade and rotate the role, or unlogged trades become a second, invisible arbitration forum" (Section 10.4). Three tests for a hallway deal [argued]:

1. It is in the forum's log within a day.
2. It touches no reserve, floor or safeguard.
3. Both sides would describe it aloud in the forum.

A deal that passes is a loan like any other (tool 7). The lender's name goes on the weekly report.

### Pace it for two years

The chapter's Meet case ran as "a month-long, high-touch incident response" (Gordon, Kirby, Hixson et al., 2026) [7]. This scenario runs for two years. So set a pace people can hold [argued]:

- **Step down from the war room.** After the first month, hold one forum and one briefing a week. Keep daily meetings for a declared stage.
- **Rotate the hard seats.** The chair, the broker and the person who says no each rotate, with a logged handover (Section 10.4).
- **Count the load a lever adds.** Compression, tiering and older bridges all page someone. Put the on-call load beside the GB in the re-shaping review (tool 5).
- **Mark the exits.** Report each bridge retired, stage ended and loan returned as done. A long effort needs visible ends.

**For example,** invented and illustrative. In March the forum cuts one product's ask by 40 TB. Its lead reads the cut in the log. In April the product's cold-page scan is "not ready." Now replay it. The chair calls the day before, gives the reasons, and names the appeal date. The product loses the same 40 TB. In May it lends 15 TB with a recall date.

**Working if:** a team below the cut line can say why it is there. Some appeals are won. Releases arrive before the trigger. The chair has rotated at least once. Nobody learned of a cut from the log.

## Question the organic plan

*Extends moves 1 and 2: the growth nobody declares.*

Most memory isn't granted through a declaration, a named and dated ask that the forum reviews. It arrives on the organic path: a trend rolled forward, a standing growth rule, an automatic top-up, a default machine shape, a renewal at last year's grant plus growth. The seed paper takes its definition of organic growth from Hixson and Guliani [6]. The SRE book's second edition sorts demand three ways. *Organic* demand is "the natural increase in demand over time as a service gains and retains users or accumulates more data." *Planned inorganic* demand covers launches, promotions and known events. *Unplanned inorganic* demand covers surges nobody scheduled. Its answer for the last kind "relies on buffer capacity, automatic scaling and deployment, and demand shaping" (Gordon, Kirby, Hixson et al., 2026) [7]. In a memory shortage, automatic scaling has little to draw on. Buffers and shaping carry the load [argued].

The seed paper aims its discipline at step changes. Organic demand goes to a statistical baseline: "smooth the organic baseline statistically, keep a register of discontinuities, and declare launches" (Section 5.3). A launch joins that baseline once its ramp is complete (Section 5.4). In a normal year, that is right. The organic path is cheap on purpose, and nobody reviews every trend line.

In a shortage, the organic path becomes the largest claim nobody has looked at [argued]. Five reasons:

1. **Nobody asks for it.** It arrives by formula, so no one defends it at the forum, and no one is asked to.
2. **The trend was set when memory was cheap.** It carries the habits of that time: generous headroom, large default shapes, caches never trimmed.
3. **It is often a trend of grants, not of use.** A forecast fitted to allocated memory grows the over-held line along with the work.
4. **It can't see the break.** The seed paper warns that a capacity trend "can't tell a one-time jump from a change in direction" (Section 5.3). A price that doubles is a break. So is every efficiency lever that lands.
5. **Steps hide in it.** The seed paper names the game of declaring organic growth as a launch to jump the queue (Section 10.3). In a shortage, the reverse pays: a launch that rides the trend never meets the forum.

The SRE chapter's first decision applies here: "Is your service large enough, growing quickly enough, or critical enough to warrant it?" (Gordon, Kirby, Hixson et al., 2026) [7]. A shortage adds a fourth question: does it hold enough memory to matter? Review the services that do, and leave the long tail on its rules [argued].

### What to question

**Forecast from use, not from grants.** Fit the organic trend to used memory at peak, normalized by the driver (the business measure memory grows with, such as users), from the move 1 baseline. Then add a stated buffer, sized and owned like any other (Section 6.3). A trend of grants is a trend of hoarding.

**Restate the trend at the break.** Treat the shortage as a split. Restate the series from the frozen baseline, and let each landed lever lower it. Don't let a trend from 2025 extend into 2027.

**List every rule that grants memory without a person.** Each one gets an owner, a trigger, a cap and a shortage setting [argued]:

| Rule | What it does in a normal year | The shortage setting to consider |
|---|---|---|
| Renewal at last year's grant plus growth | Rolls the old grant forward | Renew at used at peak, plus the trend of use, plus a stated buffer |
| Top-up at a utilization trigger | Grants more when use reaches, say, 80% of a grant | Raise the trigger for services that can wait, and keep it for those that can't |
| Autoscaler maximums | Let a service grow on its own up to a ceiling | Check that each ceiling still fits the confirmed supply |
| Default machine shape | Hands every new service a memory-rich shape | Default to the leanest shape that fits; ask for a reason to go larger |
| Default container or VM memory size | Sizes new work by template | Size from measured use after a short trial ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically) catches the rest) |
| Headroom percentage | Adds a fixed share to every grant | Size headroom per service, by kind (Section 6.3) |

**Give organic growth a place on the ranked list.** Organic growth isn't free because it is expected. Split it into tranches: growth already sold to customers, internal services' trend, and speculative growth. Rank each tranche with everything else. The cut line applies to all three (Section 9.2) [argued].

**Pull the steps out.** Any jump in a trend larger than a set size goes to the discontinuity register (mechanism 6). If it is a launch, it becomes a declaration (mechanism 12). Then it is ranked like one.

**Keep it light.** The organic path is cheap because it isn't reviewed line by line. Review by exception: the largest services, the fastest trends, and every automatic rule once. Leave the rest on the formula [argued]. The chapter's principles say the same: smaller services "benefit from simpler methods, such as shared buffers" (Gordon, Kirby, Hixson et al., 2026) [7]. One published trace supports it: "the top 1% of jobs consume over 99% of resources" (Tirmazi et al., 2020). A few reviews cover most of the memory.

### For example

Service X is the wrong place to look. Most of its 1.6 TB is Product A's launch, which already went through the forum. The organic path is where memory goes unreviewed, so the example is a different one.

Invented and illustrative. An internal platform hosts 400 services. Together they hold 200 TB of granted memory. Each year, every grant renews at last year's size plus 25%.

| Basis | Next year's grants | Change from today's 200 TB |
|---|---|---|
| The renewal rule: 200 × 1.25 | 250 TB | 50 TB more |
| From use: used at peak 150 TB × 1.15 trend of use = 172.5 TB, plus a stated 10% buffer | about 190 TB | about 10 TB less |

The rule asks for 50 TB of new memory. Sized from use, the platform needs none, and about 10 TB goes back to the shelf at renewal. The difference is about 60 TB. Bought at the lever ladder's invented spot price of $30 per GB, if it could be bought, that is about $1.8 million of memory nobody asked for by name.

Review by exception. Say the 20 largest services hold 140 TB, 70% of the grants. Review those 20 by hand. Put the other 380 on the use-based rule, with a shortage setting and an owner for the rule. All figures are invented.

It is the cheapest lever on the ladder: it costs a spreadsheet and a rule change, not a migration [argued].

**Working if:** every automatic rule that grants memory has an owner and a shortage setting. Organic forecasts are fitted to use, not grants. Organic growth sits on the ranked list in tranches.

## Forecasting organic memory: drivers and methods

*Extends move 1 and the organic review: how to fit the curve.*

To forecast a service, understand it in terms of what it consumes. Find a metric such as daily active users or queries per second that tracks its resource use closely. Then forecast the organic part from past use, with statistical methods such as linear regression, Holt–Winters smoothing or ARIMA. This is the method the SRE book's second edition sets out (Gordon, Kirby, Hixson et al., 2026) [7]. The methods themselves are older: exponential smoothing with trend and season from Holt (1957) and Winters (1960), and ARIMA from Box and Jenkins (1970). Hyndman and Athanasopoulos teach all three [56]. Each is described in plain terms in [the table below](#what-the-methods-assume-and-how-each-fails-here).

That advice holds for memory, with two twists. Memory follows a different driver from CPU. And in a shortage, the past stops describing the future at exactly the point you need it [argued].

### Pick the driver memory actually follows

CPU is a flow: it tracks the work arriving each second. Memory is mostly a stock: it tracks what the service holds. So the driver that fits CPU often fits memory poorly [argued].

Split a service's memory into four parts, each with its own driver:

| Part | What it holds | Its driver |
|---|---|---|
| Fixed | Binaries, runtimes, indexes loaded at start | None: a step per instance or per release |
| Per stock | Sessions, profiles, keys, data in memory, model weights | Users, stored GB, keys, models served |
| Per flow | Requests in flight and their buffers | Requests per second × time in system × bytes per request |
| Cache | Whatever the service chose to keep | A choice, sized by its hit-rate curve |

The per-flow part follows Little's law (Little, 1961): what is in flight equals the arrival rate times the time each request stays. So queries per second drive memory only through latency. Double the latency and the same traffic holds twice the memory in flight.

The cache isn't driven at all. It is a decision ([what each lever risks](#what-each-lever-risks)). Forecast it as the size the owner chose, not as a trend.

So for most memory-heavy services, a stock driver beats queries per second: daily active users, GB stored, keys or models served. The seed paper's sources pick a business driver the same way, such as daily active users (Gordon, Kirby, Hixson et al., 2026) [7]. One fleet regressed each service on its most-correlated business metric (Section 3) [13].

Split the traffic before you fit it ([dissect the traffic](#dissect-the-traffic), in move 5).

### Test the correlation honestly

Two series that both grow will correlate, whether one drives the other or not. A high correlation of levels proves little [argued].

- **Correlate the changes, not the levels.** Compare month-over-month changes in memory with changes in the driver. A real driver moves with memory in the short run too. Forecasters call the trap spurious regression [56]. Take out the season first, and leave out the month a lever landed, or both will blur the test.
- **Watch the ratio.** Memory per unit of driver should hold steady, or move only when something changed. A ratio that drifts every month is a sign of the wrong driver. The SRE book's second edition makes this a standing alert: "Continuously calculate and graph the ratio of infrastructure usage to product demand," and alert when it changes. That "can help you catch performance regressions and unexpected shifts in usage patterns" (Gordon, Kirby, Hixson et al., 2026) [7].
- **Check the residuals by season.** A driver that explains the year but misses every December misses the month that matters.

### Which percentile

"Use the peak" needs a number. Two different percentiles are at work, and they answer different questions [argued]:

1. **A percentile of use: what the service needs.** Take used memory over a window and read a high percentile, such as the 95th or 99th.
2. **A percentile of the forecast: what you buy against.** A forecast is a range. The SRE chapter asks for "probabilistic forecasts" in percentiles, "p50 for the median, p95 or p99 for high-confidence upper bounds." It asks for backtests to choose a "target confidence level" (Section 3; Gordon, Kirby, Hixson et al., 2026) [7].

Both are the chapter's "explicit risk tolerance" turned into a number (Gordon, Kirby, Hixson et al., 2026) [7]. Name the percentile, and you have named the risk you accept [argued].

**For use, memory needs a higher percentile than CPU.** A p95 of five-minute samples means memory runs above that line 5% of the time: over an hour a day. For CPU, that hour is slow requests. For memory, it is out-of-memory kills, unless the service can shed load gracefully. So size memory grants at p99 or the maximum over a full business cycle, with month-end, failover and the peak event in the window. Keep p95 for work that degrades rather than dies.

Why the tail, not the average? Dean and Barroso showed that in large fleets, rare slow responses on a few machines set the experience of many requests (Dean and Barroso, 2013). Memory has its own tail, and its cost is a kill, not a delay [argued].

**The window matters as much as the percentile.** A p99 over a quiet week understates a p99 over a quarter with a launch in it. Name the window with the number, every time.

**Per instance and in total are different numbers.** Each instance's p99 sizes its own limit. The fleet total is smaller, because instances don't all peak together. Size the pool to the coincident peak, as the seed paper prices capacity (Section 5.2), and each instance's limit to its own.

**For the forecast, the signed ratio picks the percentile.** That is the [shortage-to-idle ratio](/glossary/#term-shortage-to-idle-ratio) finance and product sign in advance: what running short costs, against what idle capacity costs. The seed paper's example: "a 4 : 1 ratio covers the eighth of ten outcomes" (Section 10.2). Shortage costs four times idle, so buy to about the 80th percentile. In this shortage, running short costs more than ever, so the target percentile rises. Supply may not reach it. The distance between the target percentile and confirmed supply is the named gap (mechanism 11).

For example, Service X's used memory over the first quarter of 2027, invented and illustrative:

| Reading | GB | What sizing to it would mean |
|---|---|---|
| Average | 4,900 | Short most afternoons |
| p95 of five-minute samples | 5,350 | Above it over an hour a day: kills at every daily peak |
| p99 over the quarter | 5,520 | Above it about 22 hours in the quarter, all of them failover: two drills and one real loss. The baseline's "used at peak" |
| Maximum over the quarter | 5,600 | The worst failover hour; covered by the failure reserve, not the grant |

The baseline in move 1 uses p99 over the quarter. That works for X because every hour above its p99 was a failure event, and the 300 GB reserve line covers those. X's headroom sits in that line, not inside its grant. So grants above p99 are over-held (move 1). If ordinary peaks such as month-end sit above p99, the line is too low. Use the highest ordinary peak, or add a stated headroom, and count only grants above that.

### What the methods assume, and how each fails here

Simple statistical methods are often "surprisingly effective" (Section 5.3) [56]. Each one still assumes the past continues:

| Method | What it assumes | Good for | How it fails in a shortage |
|---|---|---|---|
| Linear regression on a driver | Memory = a + b × driver, with a steady b | An attributable forecast: each term has an owner | When a lever changes b, it averages the old and new regimes |
| Quantile regression | The same, for a high percentile | Forecasting the peak directly; one published fleet used the 99th percentile [13] | Same as above |
| Holt–Winters smoothing | A level, a trend and a season, each updated as data arrives | Seasonal organic series | It reads a one-time drop as slower growth |
| ARIMA, with seasonal terms | The series' own past values and errors predict the next | Short horizons with stable patterns | Needs several seasons of history; misreads the break the same way |
| Pretrained forecasting models | Patterns learned from many other series | Many series at once ([shift 6](#what-public-work-already-shows)) | Has never seen this break either |

A capacity trend "can't tell a one-time jump from a change in direction" (Section 5.3). Every method in the table shares that blind spot. The fix isn't a better method. It is restating the series at the break.

### Forecast the driver; decide the coefficient

In a shortage, forecast in three steps [argued]:

1. **Forecast the driver statistically.** Users, GB stored or keys follow the product, not the shortage. Holt–Winters or ARIMA does this well.
2. **Decide the coefficient.** Memory per unit of driver is no longer a trend. It is what the team commits to ([tool 4](#4-approve-growth-at-the-coefficient-a-team-commits-to)), restated each time a lever lands (Section 5.3).
3. **Add the parts back.** Memory = fixed + driver forecast × committed coefficient + per-flow memory + the cache the owner chose.

The split also gives each error an owner. A miss in the driver belongs to the product. A miss in the coefficient belongs to the service. That is the seed paper's variance decomposition, volume against coefficient (Section 5). Finance will know the shape as a volume-against-rate variance.

### A worked comparison

Invented and illustrative. A service's memory at peak grows with its daily active users, about 2% a month, with a December peak. Each million users holds 3 TB, plus a fixed 20 TB. In July 2026 a compression lever lands, and each million users now holds 2.55 TB. Queries per user drift up 1.2% a month as features grow, so queries per second grow faster than users.

Each method is fitted on 2023–2026 and forecasts 2027. A short script generated the series 100 times with different noise. The table shows the median result. The split forecast was given the break date, which is the point: the discontinuity register supplies it.

| Method | Average error in 2027 | Direction |
|---|---|---|
| Holt–Winters on memory itself | 4.5% | Under: it read the drop as slower growth |
| Seasonal ARIMA on memory itself | 4.5% | Under, for the same reason |
| Regression on users, all history | 4.4% | Over: it averaged the two coefficients |
| Regression on queries per second | 7.7% | Over: queries grew faster than memory |
| Users forecast by Holt–Winters × the restated coefficient | 1.9% | Slightly under: the users forecast ran low |

Four readings:

- **Levels fooled both drivers.** Memory correlated 0.97 with users and 0.95 with queries per second, in levels. In monthly changes, users scored 0.62 and queries 0.46. The changes picked the right driver; the levels didn't.
- **Methods fitted through the break erred in opposite directions.** Smoothing undershot; regression overshot. Neither is a safe default.
- **The split forecast won 86 runs of 100.** Its remaining error sat in the users forecast, where the product team can own it.
- **A lucky month proves nothing.** Regression on all history won 13 runs, usually because two errors cancelled: a coefficient too high against a users forecast too low. The seed paper calls offsetting errors "luck, not a plan working" (Section 7).

Two further runs sharpen the lesson. Holt–Winters on memory, restated at the break, missed by 2.1%: restating helps any method. And the split forecast leaned low because its users forecast used a straight-line trend on growth that compounds. Fitted on a compounding trend, it missed by 1.4%, with no lean. About a third of the 4.5% miss in the first row is the same straight-line trend, not the break: on a compounding trend, that method missed by 2.9%.

A 4% error sounds small. On 100 TB it is 4 TB, eight times Service X's 480 GB gap. In a shortage that is memory either not ordered in time, or ordered and stranded.

### A young service: one quarter of history

Everything above assumes years of history. A service launched last quarter has three months of it, all ramp [argued]:

- **No season.** Seasonal methods need two to three years. One quarter holds no December.
- **No steady ratio.** Its memory per unit of driver is still moving. Users are still arriving, caches are still warming, and the team is still tuning.
- **No grant record.** In a shortage, it has no history to defend. It can be cut first, or over-granted on enthusiasm.

The seed paper's answer to thin history is to borrow it. "One team's handful of launches is too few to estimate from." So the planner starts from a reference class and "weights a team's own record more as it builds up" (Section 5.4). Car insurance prices a new driver the same way. Reference class forecasting comes from Kahneman and Lovallo's "outside view" and Flyvbjerg's practice of it [9, 10]. For a young service [argued]:

1. **Keep it a declaration until the ramp is done.** It joins the organic baseline only when its ramp is complete (Section 5.4). Until then it is ranked by its stage and its evidence, not by a trend.
2. **Borrow the shape of the ramp.** Take services of the same kind that launched before it. Use how their users grew after month three, and when their growth bent.
3. **Blend the coefficient.** Start from the reference class's memory per unit of driver. Move toward the service's own figure as months accumulate.
4. **Forecast simply, with wide ranges.** On three points, a drift forecast with honest intervals is safer than a fitted method [argued]; [56] sets out the simple methods. Pretrained models need no training on the series, but they still read its short history ([shift 6](#what-public-work-already-shows)).
5. **Commit the base; hold the range as options.** Firm up memory for the base case only. Hold the high case as options, with dated triggers, until two quarters of measured ratio exist.
6. **Instrument it now.** The driver, memory at peak and the ratio, from this week, so next year's planner has a history to fit (Section 5.2).

For example, invented and illustrative: a service launched in September 2026. Its own memory per million users fell from 4.0 TB in October to 3.1 TB in December, as the team tuned it. Similar services settled near 2.8 TB.

- **Blend the coefficient.** Count the reference class as nine months and the service's own as three: (9 × 2.8 + 3 × 3.1) ÷ 12 ≈ 2.9 TB per million users. Each new month moves the blend toward the service's own figure.
- **Size the range.** Its analogs suggest 6 million users by December 2027 as a base, 10 million as a high case. At the blended 2.9 TB the base is about 17 TB. The high case uses a cautious 3.4 TB, above the service's own latest figure: 34 TB.
- **Commit the base.** Firm 17 TB. Hold the other 17 as options, triggered by user counts at dated checkpoints.

### Longer lead times, wider errors

A slower supply chain changes what accuracy means. When the lead time doubles, the forecast has to reach twice as far, and its error grows nearly as fast as the distance [argued].

The same invented service shows it. Let its growth rate wander a little each month. Forecast users from the end of 2026 with Holt–Winters on a compounding trend. Over 200 runs:

| How far ahead | Median error | One run in ten is worse than |
|---|---|---|
| One quarter | 1.5% | 3.6% |
| Two quarters | 2.4% | 5.6% |
| Four quarters | 4.2% | 10.6% |
| Six quarters | 6.6% | 16.2% |

Going from a two-quarter to a four-quarter lead time raises the typical error by three-quarters, and nearly doubles the bad tail. Errors that cancelled month to month would grow with the square root of the distance: about 1.4 times. These grow faster because a growth-rate error persists, "like a ship one degree off course" (Section 6.3).

**The trend form can cost more than the noise.** The same forecast on a straight-line trend ran low: 9.3% at six quarters, 20.7% in the bad tail. With no wander at all, it still missed by 7.4%. A straight line fitted to growth that compounds falls further behind each month. Check the trend form in the back-test before you blame the service [argued].

The SRE book's second edition makes the same point from the other side. "Another way to improve accuracy is by accelerating your supply chain and reducing provisioning latency, thereby shrinking the window of time for which you actually need to predict capacity" (Gordon, Kirby, Hixson et al., 2026) [7]. A memory shortage runs that advice backwards: the window grows, and accuracy shrinks with it.

So at these lead times, accuracy is out of reach. Stop chasing the point, and plan the range [argued]:

1. **Commit the base; hold the rest as options,** as in move 3, priced in the agreement (Section 6.2).
2. **Decide as late as each layer allows.** "Each cycle commits only what its lead time forces" (Section 9.1). The commit-point map says when that is, layer by layer (mechanism 13).
3. **Re-forecast more often, not more finely.** A monthly re-forecast narrows the range as each commit point nears. A finer method a year out doesn't.
4. **Size the forecast-error buffer at today's lead time.** Use the error at four quarters, not last year's error at two (Section 6.3).
5. **Lean on the fast levers.** Claw-back, compression and cache sizing act in weeks. They cover the miss that a long lead time made unavoidable. In a shortage, efficiency is also the hedge against forecast error.
6. **Score forecasts at the horizon that matters.** Next month's error flatters every method. Report the error at the lead time you order at.

Being on the right side of a miss matters more than its size. The seed paper has finance and product sign a shortage-to-idle ratio for each layer in advance (Section 10.2). In this scenario, that ratio says which way to lean when the range is wide.

### Practice rules

- **Keep two to three years of history** before trusting a seasonal method. Fewer seasons and the seasonal terms are guesses.
- **Size the forecast-error buffer from the method's intervals** (Section 6.3). Errors in capacity forecasts tend to run in one direction for cycles at a time, so they don't cancel. Widen the intervals for that, at the lead time you order at ([longer lead times](#longer-lead-times-wider-errors)).
- **Back-test before you trust a method.** Fit on older data, forecast the next year, and score it, rolling forward one period at a time.
- **Version every fit.** A fit is a coefficient. Record it, with its date and its range, in the coefficient register (mechanism 3). Re-fit when the drift costs more than a set sum of money (Section 5.2).
- **Match the trend to the growth.** Compounding growth needs a compounding trend, or a fit on the logarithm. A straight line runs low, and the miss grows with the lead time.

**Working if:** every memory-heavy service names its driver and shows the changes correlate, forecasts the driver and commits the coefficient, and back-tests its method each year.

## The work on the floor

*Part 2, continued: the physical work. Extends moves 3 and 4: the hands behind retiring servers, re-population and expanders.*

Some levers are software. Others need people with carts, screwdrivers and test benches in the data center. Here *the floor* means the data-center floor, not the guaranteed minimums or price floors named elsewhere on this page. A plan that books the hardware levers without the field work behind them will miss its dates [argued].

Everything in this section is this page's argument. The figures are invented and illustrative.

[Case 3](case-kuantillion-cloud.md) works the same physical pipeline in depth for flash drives: pulling, testing, erasing, grading and shipping, with crews sized as a commit point. See its [reverse pipeline](case-kuantillion-cloud-practice.md#p7-run-the-reverse-pipeline-at-the-needed-rate) and the plan's [spares and pipeline first](case-kuantillion-cloud-plan.md#days-61-90-spares-and-the-pipeline-first). Most of it carries over to memory. Two things are lighter: ordinary memory keeps its contents only briefly once powered off, and it has no wear to grade. Non-volatile modules, which keep data with the power off, are the exception ([one visit, not two](#one-visit-not-two)).

### Which levers need hands

| Lever | Work on the floor | Usual owner |
|---|---|---|
| Reclaim, compression, offload, tiering in software | None beyond normal operations | Service and platform teams |
| Keep a machine past decommission (bridge) | Keep it powered, cooled and repaired; hold its rack space | Site operations |
| Harvest memory from retiring servers | Pull, test, grade, label and store each module | Site operations, with a test bench |
| Re-populate servers | Fill empty memory channels, or swap smaller modules for larger ones | Site operations, after the service drains the machine |
| Add memory expanders behind CXL | Install cards, update firmware, re-test | Site operations and platform engineers |
| Move servers or modules between pools or sites | Pack, ship, receive, re-rack, re-test | Site operations and logistics |
| Keep the spares pool stocked | Count, store and issue spare modules | Site operations |

### The floor is a supply layer with a rate

The guide's turn-up gates apply to reworked servers too ([from delivered to live](concept-supply-layers-and-lead-times.md#from-delivered-to-live)). Each gate after the first is a queue, and "crews, dock space and test positions set it." A reworked server passes the same gates: parts received, built, configured, accepted, live. It counts as supply only when it is live.

Three rates set how fast the floor delivers. The slowest one wins [argued]:

1. **Hands.** Technician hours on shift.
2. **Test positions.** Benches or racks where a reworked server can run its burn-in, a long test run that shakes out early failures.
3. **Drains.** How many machines a service can move its work off, or drain, at once. The service owner sets this from its failure domains, not the site.

For example, suppose 2,000 servers each need two more modules in empty channels, the unused slot sets wired to each processor. Each needs about 30 minutes of hands-on work. With carts, tickets and walking, one technician finishes about 10 a shift. Four technicians on one shift finish 40 a day, so 2,000 servers take 50 working days, about a quarter. If the services can only release 25 machines a day, drains become the limit: 80 working days. The plan dates the GB to the drain rate, not to the hands. Each server also re-runs its memory test before it is live, so check the test positions too.

### Plan the floor work like any supply

- **Order the work by GB per technician hour.** A server with empty channels gains memory in one visit, without removing anything. A swap takes longer and needs the old modules handled. Do the first kind first [argued].
- **Use the crews a shortage frees, if it frees any.** Where deliveries slow, less turn-up work arrives, and the same crews can harvest and rework. Where servers land part-filled, plan second visits instead. Plan either move, rather than finding it by accident [argued]. An older, bridged fleet also raises repair tickets, and those draw on the same crews [argued].
- **Batch remote sites.** Where work is done by a colocation provider's staff on request, each request has a cost and a wait. Send one large, planned request, not many small ones [argued].
- **Book the field plan in the supply plan of record** (mechanism 11). Each batch has a date, a GB figure and an owner, and it is scored promised against actual, like any supplier.

### Handle the parts as stock

Memory is worth more in a shortage than it was. Treat harvested modules as inventory, not scrap [argued]:

- **Track each module by serial number,** from the server it left to the one it enters. A module with repeated or uncorrected errors leaves the stock: sell it as faulty or scrap it. It never becomes a spare [argued].
- **Test before reuse.** Run each module through the same acceptance test as a new one. Field error rates are higher than lab figures suggest (Schroeder et al., 2009, above).
- **Mix carefully.** Servers usually expect matched memory modules, the small boards often called DIMMs, in each channel. One server maker says populated channels should hold "identical DIMMs," and that mixed capacities are "not recommended" (Lenovo Press, vendor, August 2025). So fill empty channels with modules that match the ones already there. Qualify every mix of size, speed and maker before it goes into service: test it in that server design until it is approved. Record which mixes are allowed.
- **Store and ship safely.** Use antistatic packaging. Count the parts cage weekly, and reconcile it with the ledger.
- **Keep the data chain intact.** Ordinary memory loses its contents when power is off, but the server's drives don't. It fades over seconds, not at once: memory chips "retain their contents for several seconds after power is lost," and longer when cold (Halderman et al., 2008). A harvest must not skip the steps that wipe or destroy drives on retirement. Memory waits at the rack until they are done ([one visit, not two](#one-visit-not-two)).
- **Test the module in its new slot, not only on the bench.** One large field study found that "non-DRAM memory failures from the memory controller and memory channel cause the majority of errors" (Meza et al., 2015). A good module in a bad channel still fails.
- **Don't assume old means worse.** The same study found that "more recent DRAM cell fabrication technologies (as indicated by chip density) have substantially higher failure rates." Older, less dense modules are not the weak ones by default. Measure each grade.
- **Turn on page offlining for reused memory.** The operating system then stops using a small block of memory once it shows errors. The study reports that it "can reduce memory error rate by 67%."
- **Check the support terms.** Harvested modules in a server under a maker's support contract may change what that contract covers. Ask before the first swap [argued].

### Who owns it

The seed paper's ledger gives the site team ownership of *live* (mechanism 5). So site operations owns the field plan and its rate. Service owners own the drains. Planning owns the dates the field plan feeds into the gap [argued]. That is three owners and one date. Keep the drain calendar, the field plan and the gap's dates on one schedule. When one moves, re-date the others that day [argued].

**Working if:** servers reworked per week and GB added per technician hour are on the dashboard, and no reworked server counts as supply until it is accepted and live.

## Reusing old memory behind a new interface

*Extends moves 3 and 4: a new home for memory the fleet is retiring.*

In a long shortage, the largest stock of memory a fleet can add is the memory already leaving it. Retiring servers carry older modules, often DDR4, that won't fit the newest servers' slots. A memory expander changes that. It is a card or chip that sits on a newer server's CXL link, the standard way to attach extra memory over its expansion lanes, and holds older modules behind it. The server sees them as a slower tier of memory [argued].

It matters more now because the older generation is ending ([above](#3-secure-what-supply-you-can)). New DDR4 is scarce, and new DDR5 is rationed. The modules in retiring servers are on hand.

### What the public record shows

- **One operator built its own.** Meta published a design that moves DDR4 from retired servers into new ones over CXL. It reported "up to a 25% reduction in server count for disaggregated ML inference" (Gholkar et al., 2026, above). Each chip holds 128 GB, built from 32 GB modules recovered from retired machines. Each server carries two chips: 256 GB of tier beside 768 GB of local memory. The paper puts idle latency, the wait for one read on a quiet system, at about 250 nanoseconds (ns, billionths of a second) on the tier, against about 130 ns locally. It also reports far less bandwidth on the tier, and about 50 W per server to run it. The paper also reports 29% lower average latency for one caching service, and 33% fewer job failures in the data warehouse.
- **A research design counted the carbon.** GreenSKU servers used "reused old DRAM via CXL, and reused old SSDs." The most carbon-efficient design "reduces emissions per core by 28%." Designed to meet applications' performance needs, the saving was 15%, and 8% of the cloud's net emissions after data-center overheads (Wang et al., 2024). The authors note challenges that "may prevent their adoption by cloud providers."
- **Pooling showed the latency can be small.** Pond kept performance "within 1-5% of same-NUMA-node VM allocations," using machine learning to decide how much of each VM's memory can sit in the pool (Li et al., 2023). In plain terms: nearly as fast as memory beside the virtual machine's own processor.
- **Vendors sell it.** One controller maker says its expander "enables operators to recycle their DDR4 DIMMs from decommissioned general-purpose servers" (Marvell, vendor, July 2024). It supports "up to 12 DDR4 memory modules" per controller. A product marketing vice-president there called "the recycling of DDR4" CXL's "first and foremost important use case" (via Tom's Hardware, August 2026). The same report says he put the gain from inline compression at 2 to 2.5 times. That is a vendor claim, reported second-hand, not a measured result.
- **Capable isn't the same as used.** Yole, as reported by Tom's Hardware, estimated two-thirds of servers shipped in early 2025 were CXL-capable. It put the share actually using CXL near zero, and about 13% by 2030.
- **It is a host-side tool.** One analyst firm titled a 2024 report "CXL Is Dead In The AI Era." It argued that accelerators lacked CXL support, and that a chip's edge is better spent on faster links (SemiAnalysis, March 2024). The expander helps the server's own memory, not the accelerator's.

### Where it helps, and where it doesn't

A slower tier relieves fast memory only where data can sit on it without breaking a service [argued]:

| Good fit | Poor fit |
|---|---|
| Caches and warm data | The hot working set of a latency-critical service |
| Virtual machines with many cold pages | Work limited by memory bandwidth |
| Staging for AI models' KV cache on the host | The accelerator's own memory |
| Batch and analytics that tolerate some delay | Anything whose owner won't run it in shadow first |

Three published details matter to whoever runs the tier.

- **Keep the kernel off it.** In Meta's design the tier came up as movable memory on its own node, so the kernel's own allocations stay in fast memory (Gholkar et al., 2026).
- **Let workloads opt out.** The same paper has workloads with strict latency needs opt out of the tier. Make that a setting per service, recorded with a reason.
- **Control the I/O that offload creates.** Offload to flash, moving cold pages out of memory onto flash drives, turns memory pressure into device I/O (reads and writes on the drive), beside the service's own. Meta's I/O controller paper warns that control "must be aware of these interactions to avoid priority inversions" (Heo et al., 2022).

Compressed memory is still moving in the kernel. Swap is the space on a drive where the system parks pages pushed out of memory. In October 2026, Meta engineers presented a design that "avoids swap entirely by keeping the compressed data in memory" (Tom's Hardware, reporting a conference talk). It wasn't in the kernel at that date. Treat it as a candidate, not a lever [argued].

**Size the tier to the cold share, and to a published ratio.** A slower tier frees fast memory only up to what can move onto it. The published design ran three parts fast memory to one part tier, and reported regressions at one to one. For example, if a host has 768 GB of fast memory and a 256 GB tier, the tier fills only when a quarter of its 1 TB is cold. A host whose cold share is 15% uses about 150 GB of the tier. The other 106 GB sits idle. The cold shares are invented; the sizes are the published design's [argued].

### Reopen the latency assumption

Whether a workload fits a slower tier is mostly a question for engineering teams, not planners. Most services' memory designs were approved when memory was cheap: everything held in fast memory, generous caches, tight internal latency targets. Few teams look back at a design once it works. Without a reason to, nobody will [argued].

A shortage gives the reason, if the practice makes it worth a team's time. Five steps [argued]:

1. **Separate the promise from the habit.** Ask what latency the service promises its users, and how much of that its memory accesses actually use. An internal target set years ago is often far tighter than the promise needs. For example, if a service promises 200 ms and its memory accesses take a small fraction of that, a slower tier may cost nothing a user sees. The figures are illustrative.
2. **Find what would move.** Ask what share of requests touch the data that could go to the slower tier. Cold data, by the baseline's definition, is the first candidate (move 1).
3. **Test against the promise, not against today.** Run the slower tier in shadow, and measure the high-percentile latency against what the service promises. Today's latency is a habit, not a requirement.
4. **Make it pay the team.** Credit the memory freed to the team that did the work, under the half-and-half split (tool 3). Fund the engineering time from the price it beats (tool 8). Show the shadow price of the memory the old design holds. A team that gains nothing from re-testing won't re-test.
5. **Record the answer either way.** A service that passes goes on the list of workloads eligible for the slower tier. One that fails keeps its fast memory, with the reason written down, and is asked again next year or when memory's price changes. That makes the design a dated agreement, not a permanent fact.

Schedule these reviews by size: the largest memory users first, one review per service per shortage, timed before the commit points that would buy their next memory (mechanism 13).

### The planner's arithmetic

Invented and illustrative. A fleet retires 1,000 servers in 2027, each with eight 32 GB modules of DDR4. The 70% yield below, the share of harvested modules that pass testing, is a cautious guess. It covers test failures, handling damage, error history and mixes not yet qualified. No operator publishes this yield [unmeasured].

| Step | Memory |
|---|---|
| Harvested: 1,000 × 256 GB | 256 TB |
| Passes acceptance testing at 70% | 179.2 TB, or 5,600 modules |
| Built into tiers of 256 GB, eight modules a host, as published | 700 hosts |
| Each of those hosts ordered with 768 GB of new memory, not 1 TB | Up to 179.2 TB of new memory not bought |
| Less the hosts whose cold share is under a quarter | The real figure, host by host |
| Power for the tier, at about 50 W a host | About 35 kW |

The fifth line is the honest one. Harvested TB is not relieved TB. Relief arrives as new memory you didn't have to buy, and only on hosts whose work fits the tier. Book it as the efficiency pipeline books any lever: by stage, and only when it lands (tool 1).

Three more lines belong in the plan. The published design needs 1,400 controllers for this harvest, and one that takes twelve modules needs 467. So the controller order depends on the design. The table holds back no spares. Take spares for the tier and for any bridges off the 5,600 first ([reading 6](#what-carries-over-from-kuantillions-flash-program)) [argued]. And every tier adds power to a host; count it in the site's budget.

### The path from a retired server to a live tier

Each step is a gate with its own rate, as on [the floor](#the-work-on-the-floor) [argued]:

1. **Harvest and test.** Pull, test and grade the modules (tool 6). Grade B goes to expanders.
2. **Qualify the mix.** Each combination of controller, module and server platform needs qualifying. Do the most common module first.
3. **Build and install.** Kit the cards, install them and update firmware.
4. **Turn on tiering.** The operating system or hypervisor (the software that runs virtual machines) must place pages across tiers, as TPP does (Al Maruf et al., 2023, above).
5. **Run in shadow, then live.** One service and one site first, with the risk table's guardrails. The tier counts as supply only when it is live.

### Decide it early

- **Specify the slot when you order new servers** [argued]. A harvested module needs a home. If the shortage's new servers have no free CXL lanes, the harvest has nowhere to go. That is a commit point (mechanism 13).
- **Count the controllers as supply.** The expander is a chip too. Put it on the supply plan with a lead time (mechanism 11).
- **Weigh it against selling.** Retired memory sells well in a shortage. Price reuse as margin over exit, as Case 3 does (reading 4, below), and at the shadow price if your agreements are take-or-pay (reading 2).
- **Plan its life.** When new memory gets cheaper again, the tier's value as supply falls. Its value for carbon doesn't. Decide which one the program is for before you start.

The risks are in the [risk table](#what-each-lever-risks) above: a card is a failure domain, reused modules can bring more errors, and some workloads slow down a lot. Each has a guardrail there.

## What carries over from Kuantillion's flash program

*Extends move 3: count retiring servers as supply.*

[Case 3](case-kuantillion-cloud.md) is Kuantillion's own flash program: reusing flash drives, the storage that keeps data with the power off, from retiring servers. Its stance fits this case: capacity coming back out of service is "the paper's problem run backwards" ([its strategy](case-kuantillion-cloud-practice.md)). Eight of its moves carry over to memory. The readings below are this page's [argued].

1. **Find out what already exists.** Case 3's first test is whether a program already runs, before anyone designs one ([days 1–5](case-kuantillion-cloud-plan.md#days-1-5-does-a-program-already-exist)). Ask the same of memory. Someone may already reclaim, harvest or sell retired modules, under another name. Case 3 already records one: older memory going into AI servers since September 2026.
2. **Read the agreements before you price freed memory.** Case 3's central fork is whether a reused part avoids a purchase or adds capacity ([what a reused drive is worth](case-kuantillion-cloud-practice.md#what-a-reused-drive-is-worth)). The memory agreements settle it. Under take-or-pay terms, freed memory doesn't cut spend; it adds capacity, so price it at the shadow price. Where volume can move, it avoids a purchase. Read the push-out terms too, which let a buyer delay deliveries: "the right to push out is often worth more than the right to walk away" (Section 6.2).
3. **Free memory where it binds.** Case 3 gives a reused part only its share of a short shape's value. A GB freed in a pool where cores bind fills nothing. So weight the efficiency pipeline toward the pools and sites where memory is the binding dimension, and count the rest lower.
4. **Measure against selling, not against zero.** A harvested part can be sold, and in a shortage memory sells well. Case 3 measures a reused part's value as its margin over exit: what reuse is worth, minus the pipeline's cost, minus the resale given up. Check any resale or recycling contract for retired modules, and hold modules back while you decide ([days 1–5](case-kuantillion-cloud-plan.md#days-1-5-stand-up-the-program)).
5. **Decide, for each retiring server: keep, redeploy whole, or harvest.** Case 3 makes this one decision with three answers ([P2](case-kuantillion-cloud-practice.md#p2-when-the-host-goes-keep-redeploy-whole-or-harvest)). It matters more for memory, because the bridge and the harvest compete for the same machine. Keeping a server as a bridge keeps its memory in service, but takes it out of the harvest. Price each choice at its avoidable carrying cost, not its book value.
6. **Prove it with spares, then extend.** Case 3 sends its harvest to spares first, the most predictable claim, and to workloads only once trust exists ([P6](case-kuantillion-cloud-practice.md#p6-allocate-the-harvest-across-sinks)). Do the same with harvested memory: spares first, then servers being re-populated, then new builds.
7. **Make reuse something teams choose.** Teams avoid parts they don't trust. Case 3 asks how to make reused parts a choice, not a mandate ([P8](case-kuantillion-cloud-practice.md#p8-make-reuse-something-teams-choose)). For memory: publish each grade's test record, and keep a fast swap-back if a reused module fails.
8. **Give the work a sponsor.** The seed paper places the planner in the middle, "usually owning no capacity and no budget" (Section 10). Case 3 names a sponsor who chairs the forum and funds the pipeline until the landing rule pays. A memory program spans planning, site operations, supply chain and finance, and it needs the same.

For a smaller fleet, Case 3 also scales its plan down ([if your fleet is a thousand hosts](case-kuantillion-cloud-practice.md#if-your-fleet-is-a-thousand-hosts-not-millions)). The same scaling applies here: fewer gates, the same order.

## When the flash shortage and this one run together

*Extends move 3, when flash is short as well.*

At Kuantillion, Case 3 and this case happen in the same fleet in the same year. The public record of 2026 already shows it: IDC tied both DRAM (server memory) and NAND (the chips inside flash drives) to AI demand. One driver moving two supplies is the seed paper's shared-driver case (Section 6.6). Flash was tight alongside memory ([above](#the-link-one-wafer-many-markets)). This section shows how the two programs look when they run side by side. All of it is this page's [argued], and the figures are invented and illustrative.

### Four combinations

The same AI demand pulls on both, so they usually move together. Plan for each cell anyway, because they can come apart.

| | Flash short | Flash not short |
|---|---|---|
| **Memory short** | This page's scenario, and the 2026 record. Both programs claim the same retirements, crews and dock space. Run one field plan. Offloading memory to flash spends a short part. | TrendForce's forecast for 2027, as of November 2026. Offload to flash gets cheaper, so it moves earlier in the lever order. The drive pipeline still runs, sized for what drives are worth. |
| **Memory not short** | [Case 3](case-kuantillion-cloud.md) as written. Pull the memory anyway while the server is open, and sell it or stock spares. | Neither program is urgent. Keep the pipeline at its normal rate so it can scale. |

The top-left cell is the hard one. The makers expect it; one forecaster expects the cell beside it. The rest of this section is about it.

### One retirement, two harvests

Case 3's harvest is "a byproduct" of retirement, and so is this page's. The same server releases both its memory and its drives, on the same day, from the same rack.

So make one decision per server, not one per part. Ask Case 3's question once ([reading 5](#what-carries-over-from-kuantillions-flash-program)), and price the memory, the drives and the bridge together.

| Choice for a retiring server | Memory | Drives | What it costs the other program |
|---|---|---|---|
| Keep it running as a bridge | Stays in service | Stay in service | Both harvests shrink, and the server still needs spares of both |
| Redeploy it whole | Moves with the server | Move with the server | Nothing is harvested, but the move uses crews and shipping |
| Harvest it | Modules go to grading, spares, re-population or expanders | Drives go to erasure, grading and their sinks | Nothing, if one visit pulls both |

Case 3 warns that a kept platform "raises its need for spares while cutting the harvest that would feed them." A memory bridge does that for two parts at once. The bridge has to beat both harvests, not just the memory one.

### One visit, not two

If two programs run separately, each opens a ticket and sends a technician. The second visit may find the rack already gone, and its parts with it.

The retirement drains the server once. After that, the order of work matters more than the speed [argued]:

1. **Sanitize the drives in place,** erasing their data beyond recovery, while the server is still racked and powered. The server needs its memory to run that step, so memory can't leave first. Include boot drives and any other part that holds data. Overwriting a large hard drive can take a day or more. Put that time on the retirement calendar [argued].
2. **Verify and record the result** against each drive's serial number.
3. **Power off, then pull both parts in one visit.**
4. **Split the flows at the bench,** as below.

A drive that fails sanitization, or is too dead to run it, goes to destruction, with its record. Non-volatile memory modules hold data by design. Send any you have down the drive path, not the memory path.

For example, take the 1,000 retiring servers from [the planner's arithmetic](#the-planners-arithmetic). Each holds eight memory modules and, say, four drives.

| | Memory | Drives | Overhead per visit (ticket, walk, open the chassis) | Per server | 1,000 servers |
|---|---|---|---|---|---|
| Two programs, two visits | 15 min | 25 min | 20 min × 2 | 80 min | about 1,333 technician hours |
| One program, one visit | 15 min | 25 min | 20 min × 1 | 60 min | 1,000 technician hours |

One visit saves a quarter of the hands. It also needs only one slot before the rack leaves the floor. The figures are invented. They count work at the rack only; bench testing and grading are extra.

Drains bind elsewhere. A retirement slips when tenants can't move off in time, and one slip moves both harvests (Section 6.7). Re-populating live servers needs drains too, and those are often the tightest rate on [the floor](#the-floor-is-a-supply-layer-with-a-rate) [argued].

### Split the flows at the bench

The two parts leave the server together, then follow different rules.

- **Memory moves fast.** Ordinary memory keeps its contents only briefly once powered off and has no wear to grade. A module can be tested and back in service within days.
- **Drives move slower.** They carry data. Case 3 makes them clear fit, firmware and "provable erasure" before they are supply again, with a custody record.

At the rack, memory waits for the drives' sanitization. At the bench, it shouldn't wait for anything. Split the two flows there, with one record linking them to the server they came from. And don't let memory's urgency rush the drives past erasure.

### Shared bottlenecks

Both programs draw on the same things:

- **Technicians.** A shortage may free turn-up crews (as [above](#plan-the-floor-work-like-any-supply)). Both programs will want them.
- **The retirement date, and drains.** Both harvests wait on tenants leaving the old servers. Re-population waits on services releasing live ones.
- **Rack positions for burn-in, the parts cage, dock space and shipping.**

Order the work across both by value per technician hour, at each part's own shadow price. When memory binds harder than flash, memory-rich servers go first. When flash binds harder, drive-rich servers go first. Re-rank when the signposts move.

### Where the two meet in the design

Three places connect the programs directly:

- **Offload to flash.** Moving cold memory to compressed memory or flash saves DRAM ([move 4](#4-free-memory-in-the-fleet)). In practice it spends flash that is also short. Count it as a trade, not a saving: GB of memory freed against TB of flash spent, each at its own shadow price.
- **Harvested drives as offload devices.** A harvested drive could host an offload tier. Offload writes wear drives, since flash wears a little with every write. So use only drives with high remaining endurance, the writes a drive can still take before it wears out, and watch wear. Endurance is one of Case 3's five dimensions.
- **The expander slot and the drive bay compete.** A new server's design fixes how many CXL slots and drive bays it has. Specify both when you order, as one commit point ([decide it early](#decide-it-early)).

### Spinning disk, the last step down

Spinning disks are hard drives (HDDs): magnetic platters read by a moving arm, the cheapest storage per TB and the slowest. Memory caches what flash holds, and flash caches what disk holds. Push data down one step and the step below takes the load. With flash tight too, more of that load lands on spinning disk [argued].

- **Disk runs out of reads, not space.** A drive serves a small, nearly fixed number of random reads a second, set by its arm and its spin [argued]. Engineers count these as IOPS, input/output operations per second. Capacity per drive keeps growing; reads per drive don't. One published file system says its blob storage requests are "typically small and bound by IOPS" (Pan et al., 2021). So a disk pool runs out of reads per second long before it runs out of TB.
- **Smaller caches send more reads down.** Shrinking a memory cache lets more requests miss. Normally flash catches them. When flash is short, more reach the spindles.
- **Cold starts hit hardest.** After a restart or a failover, caches are empty and every read goes down at once. A service that shrank its cache leans on disk hardest at exactly that moment.
- **More spindles aren't free.** Buying disks only for their reads buys space you don't need. And drives were on allocation in 2026, and are now allocated into 2028 ([what the record says about flash](#what-the-record-says-about-flash)).
- **Each step down is slower, by a lot.** A read that falls from memory to disk waits on a moving arm. The service's latency promise can break before the pool's read budget does. Test it against the promise, as for a slower memory tier ([reopen the latency assumption](#reopen-the-latency-assumption)) [argued].

For example, invented and illustrative: a service serves 20,000 reads a second. It frees 200 GB by shrinking its cache, and its hit rate falls from 95% to 90%. Misses double, from 1,000 to 2,000 reads a second. If flash can't absorb them, the disk pool must. An extra 1,000 reads a second is the whole read budget of many drives, not a rounding error [argued].

### Disk access has service levels too

Reads on a disk pool are not equal, and published systems say so. Meta's Tectonic file system, as published in 2021, sorted every request into one of three classes: "Gold, Silver, and Bronze, corresponding to latency-sensitive, normal, and background applications" (Pan et al., 2021). It treated "Storage IOPS capacity" as a resource to hand out, apart from space. Spare reads are shared "by descending TrafficClass."

A single machine has classes too. Linux has three: "real-time", "best-effort" and "idle" (Linux ioprio_set(2) manual page, below). They depend on the I/O scheduler in use, and the manual page says they "are not supported for asynchronous writes." So in a large store the storage service sets the order, not one kernel [argued].

So disk reads per second are a scarce dimension with a priority order, like memory. Five rules follow [argued]:

1. **Extra reads arrive at the priority of the service that caused them.** When a serving tier shrinks its cache, its misses land in the top class. They crowd out the lower classes first: batch slows, then rebuilds.
2. **Grant disk reads like memory.** Each service holds a grant of reads per second at a priority. A service that frees memory by shrinking a cache declares the extra reads (mechanism 12). It gets them granted, rather than borrowing them silently from lower classes.
3. **Protect a floor for background work.** Rebuilds, which recopy data after a drive fails, and scrubbing, which reads stored data to find errors, protect it. Reserve them a share that serving reads can't take. Old drives kept longer fail more, so rebuilds rise just when that share is squeezed.
4. **Settle collisions at the cut line.** If the pool can't serve every granted read, the forum's ranked list decides which services keep their caches (mechanism 10). The lever ladder then carries a disk price as well as a flash price.
5. **Measure by class.** Watch reads per second per TB at peak, queue time in each class, and rebuild time. A rising rebuild time is often the first sign that freed memory was paid for in disk.

Retired hard drives from the joint harvest can add reads per second to a pool that is short of them, if space and power allow. Weigh that against selling them, as Case 3 does for flash.

### One record, one forum, one sponsor

Run them as one program with two parts.

1. **One record per part.** Case 3 keeps [one record per drive](case-kuantillion-cloud-practice.md#p1-one-record-per-drive). Extend the same record to memory modules, keyed to the same server and retirement.
2. **One retirement calendar.** Both harvests follow it. Delaying a retirement for a memory bridge also moves the drive harvest. Log it as a change to both.
3. **One field plan,** booked in the supply plan of record (mechanism 11), with dates for both parts.
4. **One forum.** When the two claim the same crews, the arbitration forum decides, and the decision log names the claim displaced (mechanism 10; Section 9.2).
5. **One measure for technicians.** Case 3 notes that technicians "measured on ticket speed" send drives to the shredder. The same measure sends modules to scrap. Change it once, for both: value recovered per visit.
6. **One sponsor.** Two programs with two sponsors will bid for the same crews. One sponsor funds both until the landing rule pays (mechanism 8). The sponsor names one program lead for both, who keeps the calendar and the log [argued].

### A quarter with both

Invented and illustrative, and a different set of retirements from the planner's arithmetic. In one quarter of 2027, 1,000 servers retire, memory binds hard and flash binds moderately.

- **Weeks 1–2.** One decision per server. 150 stay as bridges, 100 are redeployed whole and 750 are harvested. The 150 bridges each need spare modules and spare drives.
- **Weeks 3–10.** Drives are sanitized in place and verified. Then one visit per harvested server pulls both parts, memory-rich servers first. Modules go to spares, then re-population, then expanders.
- **Weeks 6–12.** Drives clear grading and custody. Any that failed sanitization go to destruction. The high-endurance grade goes to spares and an offload tier; the rest to workloads or exit.
- **Each week.** The forum reviews the ranked list across both parts. The dashboard shows GB and TB recovered per technician hour, side by side.

**Working if:** each retiring server gets one decision and one visit, both parts sit in one record, and the forum's log shows which harvest gave way when they collided.

## Flash in 2027–28: the same problems, harder

*Extends all five moves to the second short part. This section covers flash only. Its judgments are this page's [argued], and every figure in an example is invented and illustrative.*

First the plain picture. Flash is the chip that keeps data when the power is off; the industry calls it NAND. Drives built from it are solid-state drives (SSDs): slower than memory, far faster than hard drives. [Case 3](case-kuantillion-cloud.md) stretched Kuantillion's older flash through 2026. This section follows flash into 2027–28, with memory short beside it. The problems are Case 3's. Three things make them harder [argued]:

1. **The memory plan now spends flash.** Each lever that moves cold memory down lands on flash. Each lever that shrinks a cache sends its misses there.
2. **The record splits.** One forecaster sees flash prices falling through 2027. The makers say they are sold out. The plan has to hold under both.
3. **Each lever falls just short.** Supply confirms 90%, not 60%. No single gap forces a decision. Together they leave a customer waiting.

Picture that customer in front of you, and a flash pool that reads zero. Nothing above you helps this quarter: the agreements are signed and the allocation, each maker's share of output assigned to you, is set. What is left is below you. It is the fleet, the contracts already held, and the levers not yet spent [argued].

### What the record says about flash

These add to [the public record](#what-the-public-record-says-as-of-december-2026) above. Each is dated, and they don't agree.

- **The forecaster expects prices to fall.** On 19 November 2026, TrendForce forecast flash contract prices, agreed in advance for regular deliveries, down "0–5% QoQ in 1Q27." It saw "all product categories entering a downward cycle from 2Q27." It expects bit supply, the total storage the makers produce, counted in bits, to grow "somewhere between 25–30% YoY in 2027." QoQ and YoY mean quarter over quarter and year over year.
- **One region's demand drives it.** TrendForce said Chinese providers cut 2027 orders for enterprise drives, the flash drives data centers buy, "by an amount that exceeds the additional demand" from American ones. It added that "U.S.-based CSPs have recently raised their 2027 demand forecasts again." CSPs are cloud service providers.
- **The makers say sold out.** On 30 September 2026, Micron expected flash to "remain supply constrained in both years," meaning 2027 and 2028. In November, another maker reported over half of 2028 under long agreements (Blocks & Files).
- **Flash prices had begun to turn.** One storage vendor's price index showed flash drives down 5 to 15% by November 2026. It was the first real fall since mid-2025. Hard-drive prices on the same index were still rising (Blocks & Files, reporting the vendor).
- **Lead times had not.** In October 2026, one distributor quoted 26 to 36 weeks or more for large enterprise flash drives. It reported supply allocated to the largest providers, and small boot drives running short (Fusion Worldwide, distributor's report).
- **Disk is no way out.** In July 2026, one drive maker said "the vast majority of our nearline exabytes are now allocated into calendar 2028" (via Tom's Hardware). Nearline drives are the bulk hard drives that data centers buy.
- **AI serving is a new buyer.** One flash maker expects cache storage for AI serving to reach about a third of AI data-center flash by 2030 (vendor forecast, via Blocks & Files). One accelerator vendor plans "petabytes of shared capacity per GPU pod" for it (NVIDIA, vendor, March 2026).

**Read the two sides together** [argued]. They measure different things. On bits they nearly agree: Micron expected flash shipments up in the mid-20s percent a year, and TrendForce has supply up 25–30%. They differ on demand. The forecast is about price and total bits. The makers' statements are about who holds the allocation. Both can be true in one quarter: cheap flash on the spot market, where whatever is for sale today is sold, and none in the drive you qualified. What is in someone's inventory is not your spec. Each server design is tested and approved with particular drives; that testing is called qualification. A drive of another size, speed, firmware or maker is supply only once it passes too.

| | Looser, by this record | Tighter, by this record |
|---|---|---|
| **Buyer** | Chinese providers; PC and phone makers | The largest American providers |
| **Channel** | Spot prices, down about 20% in two weeks of November 2026 (as reported by TechSpot) | Output under long agreements |
| **Product** | Consumer drives | Large enterprise drives; small boot drives |
| **The tier below** | None | Hard drives, allocated into 2028 |

Kuantillion sits in the right-hand column on every row. A falling price list may change what its flash costs. It doesn't change what arrives this quarter [argued].

### Three budgets, not one

Case 3 gives a drive five dimensions: capacity, performance, remaining endurance (the writes its flash can still take before it wears out), fit and condition history. The memory levers spend three of them, and each needs its own line [argued]. The seed paper already splits two: "storage capacity *and* access rate (IOPS), which are separate resources" (Section 6.1).

| Budget | Unit | What spends it in a memory shortage |
|---|---|---|
| Space | TB | Offload space, cache tiers for AI serving, cold data that can't get disk |
| Reads and writes | Operations a second, by priority class | Misses from smaller caches, pages read back, caches reloaded after a restart |
| Endurance | Drive writes, against the rating | Offload writes, cache churn, flash caches in front of disk |

A pool can show free TB and have no endurance left to spend. Endurance is rated in drive writes a day: one means writing the drive's whole capacity once a day, every day of its rated life. Published numbers show how the three differ:

- **Offload is gentle only when capped.** Meta's offload paper found about 1 MB a second of swap writes safe for its drives (Weiner et al., 2022). For example, 1 MB a second is 86.4 GB a day. On a 2 TB drive that is about 0.04 drive writes a day. The cap protects the drive, and it limits how fast memory can move down.
- **The step down is steep.** The same paper puts a read from compressed memory at about 40 microseconds, at the 90th percentile. Its drives ranged from 470 microseconds to 9.3 milliseconds.
- **Cache tiers for AI serving write hard.** One vendor-sponsored test measured "roughly 3.2 drive writes per day per drive" on a mirrored array, which keeps every block on two drives. That was above the drive's rating of 3 (StorageReview, sponsored by Solidigm, July 2026).
- **A worn cache drive costs compute, not data.** The same test notes: "The cache is disposable by design, and the failure mode of a worn drive is recompute, not data loss."
- **Capacity drives can't take that load.** Flash stores bits in tiny cells. Drives that pack four bits into each cell, called QLC, are cheap per TB but wear fast. Case 3 records large QLC drives rated near 0.6 drive writes a day ([its scenario S7](case-kuantillion-cloud-full.md#s7-low-endurance-flash-meets-write-heavy-work)). TLC drives store three bits a cell, and wear more slowly.

So plan flash in at least two classes [argued]. The *capacity class* is cheap per TB and low in endurance. The *write class* is rated for churn. The memory levers mostly need the second. If flash eases, Case 3 expects large capacity drives to get cheaper first ([its two futures](case-kuantillion-cloud-full.md#8-two-futures-and-the-signposts-between-them)).

### Where the memory plan lands on flash

Each memory lever in [move 4](#4-free-memory-in-the-fleet) has a flash side [argued]:

| Memory lever | Space | Reads and writes | Endurance |
|---|---|---|---|
| Compress cold pages in memory | None | None | None |
| Offload cold memory to flash | About a TB per TB moved | Pages read back, at the service's priority | Low if capped, high if not |
| Shrink a cache | None | Every new miss is a read | Little |
| Move an AI cache to a flash tier | Large, and sized per accelerator | Heavy both ways | The heaviest of all |
| Run training on preemptible memory | Checkpoint space | Bursts of writes | More, as checkpoints get closer |
| Keep a server as a memory bridge | Its drives stay in service | None | Uses up drives the harvest wanted |

Two things stand out [argued]. Compression in memory spends no flash at all, so it goes first. And offload spends little space, because a fleet holds far more flash than memory. What offload spends is writes and reads.

Two cautions for whoever turns these on [argued]. First, the kernel's compressed swap cache sits in front of a swap device. When its pool fills, it "evicts pages from compressed cache on an LRU basis to the backing swap device" (Linux kernel documentation, zswap). So cap the pool, or switch writeback off per control group. Otherwise compression becomes offload that nobody capped. Second, find which drive the offload lands on. On many hosts the swap device is the boot drive: small, rated for few writes, and short in this record.

### Kuantillion's flash ledger, one quarter

Invented and illustrative, in PB (petabytes; one PB is 1,000 TB), and not sized to any fleet. It is the second quarter of 2027. The annual plan set flash demand before the memory response began. The order of 4,100 PB was placed against that plan of 3,900. The extra 200 PB is a stated buffer, named as such to the suppliers.

| Line | Capacity class | Write class | Total |
|---|---|---|---|
| *Demand in the annual plan* | | | |
| A. Cloud block and object storage | 1,800 | 600 | 2,400 |
| B. Cloud machines with local flash | 0 | 500 | 500 |
| C. Own AI, and Velloran's hosts: checkpoints and data | 600 | 300 | 900 |
| D. Spares and replacements | 50 | 50 | 100 |
| **Plan subtotal** | **2,450** | **1,450** | **3,900** |
| *Demand added since the plan* | | | |
| E. Cold data that couldn't get disk | 300 | 0 | 300 |
| F. Cache tiers for AI serving, mirrored | 0 | 240 | 240 |
| G. Offload space for cold memory | 0 | 40 | 40 |
| H. Larger flash caches under shrunk memory caches | 0 | 120 | 120 |
| **Added subtotal** | **300** | **400** | **700** |
| **Total demand** | **2,750** | **1,850** | **4,600** |
| *Supply confirmed* | | | |
| I. Agreements: 95% of 2,600, and 90% of 1,500 | 2,470 | 1,350 | 3,820 |
| J. Case 3's harvest, cleared for reuse | 40 | 60 | 100 |
| K. Stranded flash reclaimed by pooling | 60 | 40 | 100 |
| L. Retirements deferred a quarter | 80 | 60 | 140 |
| **Total supply** | **2,650** | **1,510** | **4,160** |
| **Shortfall** | **100** | **340** | **440** |

Four things to read in it [argued]:

1. **The plan looked covered.** In this invented ledger, agreements confirm 3,820 PB against a plan of 3,900. That is 98%. The shortage is in the 700 PB the plan never saw.
2. **It is a write-class shortage.** The write class is short 340 of 1,850 PB, or 18%. The capacity class is short 100 of 2,750, under 4%.
3. **The memory response caused it.** Lines F to H come from the memory shortage, and add 400 PB to the write class. Without them, that class would be 60 PB over.
4. **Two supply lines are borrowed.** Line L keeps drives that Case 3's harvest was counting on. Line J is that harvest. Next quarter can't book both.

### The levers, each just short

The lever ladder works for flash as it does for memory ([what changes in the numbers](#what-changes-in-the-numbers)). Here it is for the write class, short 340 PB. Mirroring keeps two copies of each block; striping spreads one copy across drives. Invented and illustrative:

| Lever | PB freed | Cost per TB freed, per year (illustrative) | What it spends |
|---|---|---|---|
| Reclaim more stranded flash by pooling | 50 | $10 | Effort, and a shared failure domain |
| Stripe the disposable cache tiers of line F; don't mirror them | 120 | $25 | Accelerator time, when a drive fails |
| Shorten how long idle AI caches are kept | 60 | $40 | Accelerator time, on every dropped cache |
| Keep worn drives on read-mostly work, past plan | 70 | $60 | Failures, spares and repair hours |
| Buy another maker's drive on the spot market | As found | Two quarters to qualify | Test slots, and a firmware risk if rushed |

The first four free 50 + 120 + 60 + 70 = 300 PB. The class is short 340. So 40 PB stays short this quarter, whatever is spent.

![Bars for one quarter of flash, in PB. Capacity class: demand 2,750 against supply 2,650, short 100. Write class: demand 1,850 against supply 1,510, short 340, or 18%. A second bar splits the 340 PB: four levers free 50, 120, 60 and 70 PB, and 40 PB is left. Illustrative.](figures/case4-flash-ledger.svg)

*Illustrative.* Agreements cover 98% of the plan, and the write class is still short 18%. Four levers free 300 of its 340 PB. The last 40 PB waits.

- **The shadow price is $60 per TB a year,** the cost of the last lever used. It holds only up to 300 PB.
- **Past that, no lever sets flash's price this quarter.** The 40 PB is worth what the line that waits forgoes (rule 2). It goes on the fulfillment ledger with an owner and a date (mechanism 5). The forum's ranked list decides which line waits (mechanism 10).
- **The fifth lever is supply two quarters out.** Start it now, or it stays two quarters away.
- **The capacity class closes more easily.** If flash eases, its 100 PB is the kind Case 3 expects to ease first. It still has to be a drive Kuantillion has qualified.

### Endurance is a stock you spend

Flash cells wear a little with each write. So a drive's rated writes are a stock, like fuel. Case 3 cites a field study in which most drives used under 1% of it a year. So wear rarely binds. The memory levers change that for the drives they land on [argued].

For example, invented and illustrative: a drive is rated for five years at one drive write a day. A cache tier writes it three times a day. It wears out in 5 ÷ 3 years, which is 20 months. So line F's 240 PB needs replacing at 240 × 3 ÷ 5 = 144 PB a year, not 240 ÷ 5 = 48. The extra 96 PB a year is demand that no forecast in TB will show.

- **Give every lever an endurance budget.** State the writes a lever may spend per drive per day. Meter the writes that reach the flash, not the writes the host sent. Inside the drive, housekeeping moves data around to free space, and that adds writes the host never sent. Writes reaching the flash, divided by writes the host sent, is called write amplification [argued].
- **Put write-heavy work on drives built for it.** Case 3 notes older write-intensive drives rated at 10 to 17 drive writes a day. Some of its harvest suits offload better than a new capacity drive does.
- **Tell finance the two clocks differ.** A drive whose cost is spread over six years in the accounts, but which wears out in 20 months, leaves 52 of 72 months on the books. Ask how write-heavy tiers should be depreciated. That is a question for accountants, not a ruling [argued].
- **Feed it back to Case 3.** Its wear sub-decision asks how hard to run a drive in its first life ([P2a](case-kuantillion-cloud-practice.md#p2a-the-wear-sub-decision)). The memory levers are now the hardest users. Report endurance used by lever at the same review.

### The first hour, the first week, the first quarter

A customer is waiting and a flash pool reads zero. In order [argued]:

**The first hour: find which zero it is.**

- Name the class, the site and the budget: space, reads or endurance. Zero is nearly always one of them, in one place.
- Look down, not up. Check the parts cage above its spares floor, the harvest in grading, stranded flash in the same site, and capacity out on loan. Take nothing from grading before it clears erasure.
- Stop what is still spending. Pause new offload and cache-shrink rollouts into that pool.
- Leave three things alone: the rebuild floor, the spares pool and redundancy for durable data.
- Give the customer a true answer: a substitute now, a date, or a no.

**The first week: make it a line with an owner.**

- Put the gap on the fulfillment ledger by class, with a date (mechanism 5).
- Ask supply for confirmed deliveries by class and week, not by quarter.
- Run the flash ladder, and take the remainder to the forum (mechanism 10).

**The first quarter: stop it recurring.**

- Add flash by class to the commit-point map (mechanism 13).
- Start qualifying a second source for the class that ran out.
- Make every memory lever declare its flash before it is booked (mechanism 12).

### Who runs out first

**Cloud customers.** Three products draw on flash, and they fail in a known order [argued]:

| Product | What runs out | Why it goes in this order | The lever, and where it stops |
|---|---|---|---|
| Machines with local flash | Whole drives, in one zone | The flash is fixed in the host. It can't be pooled or lent | Offer a networked volume instead; it is slower |
| Block storage | Writes and reads, before space | It is pooled and thinly provisioned, so space stretches | Thin provisioning is flash sold twice; cap it per pool |
| Object storage | The tier below it | Cold data meant for disk lands on flash | Erasure coding and compression spend CPU, which isn't short |

Case 3 records capacity errors that name local flash, beside CPUs and accelerators. That shape goes first.

**Kuantillion's own AI.** Training writes checkpoints in bursts, and reads data lakes that mostly want disk. Serving wants the write class for its cache tiers. One trade hides here. Preemptible memory raises interruptions, so checkpoints get closer ([move 4](#4-free-memory-in-the-fleet)). Each one is a burst of flash writes. Longer intervals save flash and redo more work. Set the interval once, with both costs in it [argued].

**Velloran Labs.** The lab's contract counts accelerators. Its flash rides inside the hosts, as its memory does. In this scenario, a host that ships with fewer drives still counts as delivered; that detail is invented. So Velloran should ask for flash per accelerator in writing, by class ([where the seats collide](#the-other-seat-velloran-labs-side-of-the-contract)). One lab's supply agreement with a memory maker reportedly covers drives too (The Next Web, June 2026). [The lab's seat](case-kuantillion-memory-lab.md#data-checkpoints-and-flash) lists the lab's four uses of flash.

**Service X.** X is a document store, so its data already lives on flash and disk. In [the example](#the-example-through-2027), X frees 400 GB by compressing in memory. That spends no flash. Suppose compression slips a quarter, and X offloads instead. The 400 GB needs about 400 GB of flash, which is small. What X must declare is the rest: its write rate under the cap, and its page reads at serving priority. X's flash ask is three lines, and space is the least of them [argued].

### Supply: agreements, second sources and qualification

Move 3's rules hold for flash. Five things differ [argued]:

1. **Buy by class.** An agreement for bits is not an agreement for endurance. Write the class, the capacity point and the form factor into each line.
2. **Write the substitutions in.** Say which class can stand in for which, and at what ratio. A capacity drive can replace a write drive only for work that writes little.
3. **Qualification is the lead time.** Qualifying means testing a drive model in your own servers until it is approved for them. For hard drives, large providers "usually qualify them for six to 12 months" (Tom's Hardware, July 2026). Case 3 records drive qualification as slow, at a cost nobody publishes. A cheap drive you haven't qualified is two quarters away.
4. **Keep a second source warm.** A second source is another maker approved for the same part. Qualify it before you need it, and buy a little from it each quarter. A token share earns a token allocation, so size the share to the cover you want. A rushed qualification skips burn-in, and Case 3's firmware faults struck at fixed ages.
5. **Read the floor twice.** Many long agreements set a price floor, a minimum paid even when the market falls. If prices fall in 2027, a flash floor binds before a memory floor does.

Smaller buyers are signing too. In August 2026, one GPU cloud announced a multi-year agreement for priority access to enterprise drives (StorageReview). Priority is a place in line, not a delivery date.

### Drives kept longer

Case 3 covers the harvest. Three things change when memory is short too [argued]:

- **Stretching is cheap for most drives, and dear for a few.** Most drives have endurance to spare. The ones under offload and cache churn don't. Track wear by lever, not by fleet average.
- **Age isn't the main risk.** In Case 3's field studies, firmware, model and error history predict failure better than age. Failures cluster, and two firmware faults struck at fixed power-on ages. A longer life crosses more of those ages.
- **The harvest is too small to close the gap.** Case 3 puts it at a few percent of a year's flash, in its central, illustrative case. In the ledger above it supplies 100 of 4,600 PB. It matters most as spares for the drives kept past plan.

Nobody has published failure rates for drives run past plan under offload writes [unmeasured].

### How flash fails in a memory shortage

| Failure | How the memory plan causes it | Guardrail |
|---|---|---|
| A cohort wears out together | One lever writes the same drives at the same rate | Case 3's cohort cap for each redundancy group; stagger the rollout |
| A firmware fault at a fixed age | Lives stretch past the age anyone tested | Enforce the firmware baseline before extending any cohort |
| Writes multiply inside the drive | Short-lived and long-lived data share a block | Meter the writes that reach the flash; keep cache data apart |
| A failover or restart storm | Cold pages turn hot at failover; emptied caches refill after a restart | Ramp load after either; keep read headroom by class |
| Durable data on spent redundancy | Rebuilds lose their share of reads | A floor for rebuilds that serving can't take ([disk access has service levels too](#disk-access-has-service-levels-too)) |
| A disposable tier that wasn't | Durable data lands on a striped cache tier | Name each tier disposable or durable, and check what is written there |

### When both are short: which levers cancel

Some memory levers and flash levers undo each other [argued]:

| Memory lever | Flash lever it fights | Why |
|---|---|---|
| Offload cold memory | Stretch drive lives | Offload writes use up the life being stretched |
| Move AI caches to flash | Shorten cache retention | One fills the tier the other empties |
| Shrink memory caches | Pool flash with less headroom | Misses need the read headroom that pooling removed |
| Preemptible memory for training | Longer checkpoint intervals | More interruptions call for closer checkpoints |
| Keep a server as a memory bridge | Harvest its drives | The server can't both stay and be taken apart |

Order the levers by what they spend [argued]:

1. **Spend what isn't short.** CPU is available. Compress in memory before you offload. Compress and erasure-code on flash before you buy. Erasure coding protects data with computed spare pieces instead of full copies.
2. **Spend the looser class.** Space on capacity drives comes before anything on write drives.
3. **Spend reads, by class.** Grant them, and keep the rebuild floor.
4. **Spend endurance last, and capped.** Writes on the write class are the scarcest thing in both plans.

Then price each memory lever in flash. On price alone, offload nearly always wins. For example, at the invented figures above, a TB of memory is worth $4,000 a year. The TB of write-class flash it spends costs $60. Offload fails on quantity, not price: the class is at zero, in that site, this quarter. So check the flash ledger before the memory ladder, not after [argued].

### If flash loosens

Take the forecaster's case seriously: prices fall through 2027, and any buyer can buy. Case 3 called this Path B, and stress-tested an early turn ([its scenario S1](case-kuantillion-cloud-full.md#s1-the-shortage-ends-early)). The November forecast is close to that scenario. Sort the flash moves by regret, as for memory [argued]:

| If flash prices fall through 2027 | Moves |
|---|---|
| Still pays | The flash ledger by class; endurance budgets; write caps; reads granted by class; a second source qualified; Case 3's record for each drive |
| Pays less | Drives stretched past plan; the harvest sent to workloads; flash held in the cage. Case 3 expects the workload sink to shrink first |
| A cost | New long agreements with floors; prepayments; cache tiers sized at 2026 prices |

Three things stay true in the loose case [argued]. A cheap drive still has to be qualified. A write-heavy lever still wears out whatever it lands on. And disk stays allocated into 2028, so cold data keeps arriving.

**Signposts for flash,** all public, to read each quarter [argued]:

| Signpost | Points to tight | Points to loose |
|---|---|---|
| Enterprise drive contract prices | Flat or rising into 2027 | Falling two quarters running |
| Lead times for large enterprise drives | Still over 26 weeks | Back to stock |
| Makers' share of output under agreements | Rising | Agreements reopened |
| American providers' 2027 forecasts | Raised again | Cut, as Chinese providers' were |
| Hard-drive allocation | Extends past 2028 | Drives offered above allocation |

Case 3 keeps a longer list ([its signposts](case-kuantillion-cloud-plan.md#signposts)). Use one list for both programs.

**Working if:** flash has a ledger by class and site, every memory lever declares its flash before it is booked, and no pool reaches zero unseen.

## Inside Kuantillion: cloud customers and AI, competing for the same memory

*Part 3 of 5: where you sit.* *Extends move 2: the hardest ranking, between paying customers and the company's own AI.*

Kuantillion sells cloud and also builds AI, so it faces the shortage twice. Outside, it competes with other buyers for the suppliers' output. Inside, its own demands compete for what arrives. The next section covers buyers served after the largest. This one is for the largest, where the hardest trade-off happens inside one company [argued].

### Who competes

At least four kinds of demand draw on the same allocation: the share of the memory makers' output assigned to Kuantillion [argued, illustrative grouping]:

| Demand | What it brings | How firm it is | How it can bend |
|---|---|---|---|
| Cloud customers under contract, Velloran Labs among them | Revenue now, and trust | A contract: firm, with penalties | Hardly at all, but delivery dates can be renegotiated |
| Cloud growth on demand | Revenue soon | A forecast, with odds | Can be priced, queued or sent to another region |
| The company's own AI products, serving users | Users and revenue, often strategic | An internal agreement | Model size, cache retention, launch scope |
| The company's own AI research and training | The next generation of products | An internal agreement | It can wait in a queue, or run on spare capacity |

Some cloud customers are AI companies themselves. So "cloud against AI" is too simple: AI demand sits on both sides.

### What companies have said in public

Everything in this subsection is quoted or paraphrased from public calls and interviews. The statements are about compute in general, not memory alone. The trade-off has the same shape.

- **The order.** Alphabet's chief executive puts compute for the AI frontier first: "that's non-negotiable." He adds: "After that, we plan for all our businesses" (interview, October 2026). Microsoft's chief financial officer gave an order too. Its own applications come first, then "the long-term nature of R&D and product innovation," then cloud customers (January 2026).
- **The cost.** Alphabet's chief executive: "Our cloud business is at any given moment in time forgoing short-term revenues." Microsoft, earlier: "We say no to some of the demand that may be something that we could serve, but it's not in our long-term interest" [72].
- **Memory, by name.** Amazon's chief executive said there is only so much memory, and that he doesn't expect the shortage to end in 2027. He called 2026 capacity sold out, 2027 largely sold out, and a good part of 2028 sold (podcast, 23 October 2026, as reported by Hans India).
- **Guidance is an allocation.** Microsoft's chief financial officer calls its cloud guidance "an allocated capacity guide." Had all its new accelerators gone to the cloud, she said, "the KPI would have been over 40" (January 2026). In context, the KPI is the cloud's growth rate.
- **The timing.** Alphabet's chief executive calls it "a long-range planning process, not a short-term allocation exercise" (earnings call, October 2026).
- **The bridge.** Alphabet's chief financial officer said: "we started utilizing third-party compute capacity at the end of Q3" (same call).
- **Cloud growth is limited by supply.** The head of Alphabet's cloud business said: "we could obviously serve a lot more demand with capacity" (same call).
- **AI companies face the same trade.** One AI developer's finance chief described "things we're not pursuing because we don't have enough compute" (Business Insider, April 2026).

None publishes the mechanism: who decides, on what data, and how often (Section 13). The one published mechanism, a quota marketplace in a preprint, covers internal teams only [18]. So what follows is this page's argument, built from the seed paper's mechanisms. It describes no company's practice [argued].

### Ten rules for the trade-off

1. **One ranked list, with floors.** For example, if two pools have two planners, each pads against the other. The company can then bid against itself at its own suppliers. Set a floor for each kind of demand in the annual plan: the least it gets, whatever else happens. Rank everything above the floors on one list, in one forum (mechanism 10), the standing meeting that owns that list. If confirmed supply falls below the floors, re-date contract deliveries first. Then a named executive re-sets the floors, on the record [argued].
2. **Price internal demand at what it displaces.** For example, if an internal team pays cost while cloud customers pay the market price, memory looks cheaper inside than it is. Charge internal demand the shadow price, what one more GB is worth to the plan (Section 4; [three prices](concept-three-prices.md)). While levers, the ways to free memory already in the fleet, can still close the gap, that is the last lever's cost. Once they can't, it is the revenue displaced, less any cost that goes away with the sale. The seed paper credits Hirshleifer's rule of pricing internal transfers at marginal cost [36]. This is a planning price. Tax and accounting transfer prices do a different job [argued].
3. **State the cost of the order.** Every order forgoes something. Write down what, in revenue or in time, before choosing. Then the choice is a decision, not a default ([buying accelerator capacity](buying-accelerators.md#who-gets-scarce-accelerators)) [argued].
4. **Sell only what supply has committed.** An external commitment is a contract; an internal one is an agreement. Sell firm only what supply has answered with a dated commit. The rest is *uncommitted* (Section 6.1; [planning capacity you sell](selling-capacity.md)).
5. **Let the flexible demand bend first, with a date.** Training can wait in a queue; a customer's running service can't. Give research a preemptible class that fills idle memory: work that can be stopped whenever paying work needs the memory back. In Borg, "every user has infinite quota at priority zero" [17]. Research then gets every spare GB without displacing a contract. But a queue with no date is a cut. Give each deferred run a start date and a shortfall tolerance (Section 6.7) [argued].
6. **Decide twice: at the order and at the build.** The order to the memory maker fixes the total, and the split between HBM (the memory stacked beside AI chips) and ordinary memory. That is the commit point (mechanism 13): the last date that order can still be placed, so the last day the split can change. Ordinary modules stay interchangeable until they are built into a server. After that, memory in an accelerator host, a server built around AI chips, can't serve a general-purpose virtual machine. So the split between shapes is made at the build order, not at delivery [argued].
7. **Buy for the company, not for each side.** The same suppliers make high-bandwidth memory for accelerators and ordinary memory for servers. One negotiation trades one against the other. One driver, AI demand, moves both, so plan them together (Section 6.6). Rules 6 and 7 assume chips Kuantillion designs. Where an accelerator is bought complete, its maker buys the HBM [argued].
8. **Tie the revenue guide to the allocation.** Revenue from capacity is capacity times price. So a revenue guide is a capacity statement, as one provider says in public. Finance and planning work from one allocation table. For example, if the forum moves 10 PB (petabytes; a PB is a million GB) from cloud growth to research, the guide moves with it [argued]. Tell investors the constraint by name, and give the guide as a range that follows confirmed supply. Customers and investors should hear the same facts ([leading through it](#leading-through-it-decisions-in-order)) [argued].
9. **Count AI demand on both sides.** Some cloud customers are AI companies. Their asks and the company's own AI asks follow one driver, so they rise together (Section 6.6). Don't plan on one being low when the other is high [argued].
10. **Rent outside only as a dated bridge.** A provider short of its own capacity can rent another's; one has said so in public. Kuantillion already does: Case 3 records third-party compute from the third quarter of 2026. It costs margin, and it draws on the same short market. Like any bridge, a stopgap held until real supply lands, give it an end date and an owner (Section 6.4) [argued].

The forum logs every override. Only a named executive overrides the cut line, the point on the ranked list below which asks go unfunded, "logged with the displaced claim" (Section 9.2). Revisit the order each quarter, against the exit signposts. The right order in a shortage is rarely the right order after it [argued].

### How customers adjust, and the strain it puts on the provider

Customers don't sit still in a shortage. Each one adjusts to protect itself. Each adjustment is rational for that customer, and together they strain the provider. Most of them make the shortage look worse than it is [argued].

| What customers do | Why it makes sense to them | What it does to the provider |
|---|---|---|
| Hold instances they aren't using | Released capacity may not come back | Utilization falls while the region sells out. Memory sits reserved and idle |
| Convert on-demand to reservations and commitments | A reservation sits in the protected row ([is renting insulation?](#is-renting-insulation)) | The floor grows, and less is left to rank. Some of it is padding |
| Ask several regions, or several providers, at once | Whichever fills first wins | The same demand is counted two or three times. Orders cancel when one fills |
| Move together to the next instance family or region | It's the obvious fallback | One stockout cascades into the next family, and the next region |
| Let autoscalers retry on capacity errors, and hold on scale-in | Automation does what it was told | Bursts of provisioning calls; capacity that never comes back down |
| Buy ahead of an announced price rise | A cheaper month | A spike before the effective date, then a lull |
| Re-shape to leaner machines, or compress | Memory got dear | Relief. This one helps |
| Leave, or arrive from a rival's shortage | The other side looked better | Revenue swings, and demand nobody forecast |

*In the table:* an instance is a rented virtual server, and a family is a line of instance sizes with the same memory per core. On-demand is rented by the hour with no hold. A reservation or commitment pays ahead for capacity held for you; the protected row is that held demand, served before anything is ranked.

The seed paper names the root pattern. Padded asks are "a rational response to expected rationing," and they get amplified up the chain: the rationing game, "one of the four causes of the bullwhip effect" (Section 6.2). The bullwhip effect is Lee, Padmanabhan and Whang's [67]: small swings in end demand grow into large swings in orders further up the chain. When supply loosens, the padding comes off, and orders "drop as sharply."

**What the provider can do** [argued]:

1. **Read demand net of the adjustments.** Track reserved against used for each customer, and flag the same request seen in several regions. Discount a buyer whose orders run high, as a supplier would (Section 6.2).
2. **Don't reward the big ask.** Rules that split shortfalls in proportion to orders make buyers "order more than they need" [A5]. Allocate on history and use instead. Close the history window before you announce the rule. Buyers who know that past use earns future share will use more to earn it (Cachon and Lariviere, 1999).
3. **Make releasing safe.** Easy access "reduces the incentive for teams to hoard" (Section 6.3; Gordon, Kirby, Hixson et al., 2026) [7]. Offer a right to return capacity with priority to get it back, like a loan with recall ([tool 7](#7-lend-memory-with-a-recall-date)).
4. **Spread the fallbacks.** Publish alternatives in tiers, matched by memory per core. Don't let every customer's next choice be the same family.
5. **Design capacity errors for a crowd.** Return a clear error, when to retry and where else to go. Rate-limit provisioning retries so one region's stockout doesn't become an API storm.
6. **Use price and shape.** Price memory-rich shapes toward their shadow price, and make lean shapes easy to choose. Re-shaping is the one adjustment that frees memory.
7. **Watch the leading signs.** Reservation conversions, the idle share of reserved capacity, the capacity-error rate and requests shifting between regions all move before revenue does ([what to watch](#what-to-watch-each-week)).

For example, invented and illustrative: one region's memory-rich family runs out at noon. By evening, requests for the same family in the next region are up 40%. That region runs out too. Half the new requests come from customers who already hold capacity in the first region. Tiered fallbacks and a retry limit would have spread the 40% across three families and two regions.

Customers feel all of this first through the provider's APIs. [APIs in a shortage](#apis-in-a-shortage) covers both sides of that interface.

### The game underneath: prices, queues and honest asks

*Extends [rules 1 and 2](#ten-rules-for-the-trade-off), [tools 3, 7 and 9](#making-efficiency-the-real-supply), and [design G](#the-practices-own-designs-built-on-top). The published results are their authors' own. The reading for a memory shortage is this page's [argued].*

The table above lists eight moves. Underneath them is one game, played at three levels: between product areas, between customers and a provider, and between buyers and makers. At each level, one player's safe move makes the shortage worse for all [argued].

**Holding is the safe move.** For example, invented: product areas A and B each hold 100 GB they won't use this quarter. Memory released goes to the shelf, a shared pool teams draw on at their peaks ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).

| | B releases | B holds |
|---|---|---|
| **A releases** | The shelf holds 200 GB. Each draws on it at its peak | A waits on the ranked list at its peak. B is covered |
| **A holds** | A is covered. B waits | Both are covered. 200 GB sits idle, and a third team's launch slips |

Whatever B does, A is safer holding. B reasons the same way. So both hold, and the fleet loses 200 GB that neither needed. Game theory calls this shape a prisoner's dilemma. Nobody in it is acting badly. The seed paper calls padded asks "a rational response to expected rationing" (Section 6.2). Capacity requests are budgets, and people "lie in the formulation of budgets" where the rules pay them to [95].

Not all of it is calculation. In one supply-chain experiment, about a fifth of players hoarded and placed phantom orders. The authors found hoarding and phantom ordering "never rational in the experiment" (Sterman and Dogan, 2015). So a better rule won't stop all of it. The same briefing for every team does part of the work (Section 10.2) [argued].

**Five ways to change what pays** [argued]. Each is already a tool on this page. The game says why each works, and where it leaks.

1. **Make release safe.** A right of recall changes the top-right cell: A releases, and is still covered at its peak ([tool 7](#7-lend-memory-with-a-recall-date), [tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)). It works only while every recall is honored. One refused recall teaches the fleet to hold again.
2. **Let the game repeat, in the open.** Cooperation can last when players expect to meet again and can see each other's moves (Axelrod and Hamilton, 1981). The forum's log of releases, recalls and claw-backs is that record. Ostrom's design principles for durable commons include monitoring, and sanctions that start small [97]. The claw-back's kept quarter is a small first sanction.
3. **Don't let the size of the ask set the share.** Rules that reward bigger orders get bigger orders [A5]. The same paper finds rules that draw honest orders. It also finds they can leave every party worse off: "truth-telling is not a universally desirable goal" [A5]. A rule built on history has a game of its own. When a supplier allocates on past sales, buyers sell more in slack times to earn allocation later (Cachon and Lariviere, 1999). So measure history at peak use, over a window that closed before the rule was announced.
4. **Don't ratchet.** If memory a team frees this year lowers its grant next year, its best move is to hide the next lever. Economists call this the ratchet effect: good results now buy a harder target later (Weitzman, 1980). Tool 3's kept half is one counter. Add a second: carry the kept half across the annual plan, so a restated coefficient (the team's memory per unit of work) doesn't erase the reward.
5. **Make a signal cost something.** A forecast that is free to inflate tells its reader little. Makers know it: they were reported to ask buyers for end customers and order volumes ([move 3](#3-secure-what-supply-you-can)). Prepayments and take-or-pay terms, owed for the agreed amount whether taken or not, do the same job: they cost the buyer if the demand isn't real. Inside a company, the equivalents are a stage's evidence (Section 5.4), a coefficient commitment (tool 4) and the bridge premium charged to a late ask (Section 6.4).

**Price, queue or auction.** Three ways to ration, and where each fits [argued]:

| Rule | It fits when | It fails when | On this page |
|---|---|---|---|
| A ranked list with floors | Asks are few, large and comparable | Worth differs widely inside one class, and nobody can say so | Rule 1 and move 2 |
| A posted price | Budgets are hard, and set evenly | Budgets are soft, or the largest organization simply outbids | Tool 3 and rule 2: to inform and reward, not to ration |
| An auction or internal market | The resource is fungible and short-horizon, with many bidders | Memory is stateful and lumpy, and a few bidders can move the price | Design G, in shadow |

One old result explains the middle row. A price system serves need best when needs vary widely and incomes are even. Rationing does better when needs are alike, or incomes unequal (Weitzman, 1977). Inside a company, a team's income is the budget its leaders hand it. So a price is only as fair as the budgets behind it [argued]. The published marketplace says so in its own terms: administrators assign each team's income "to reflect their relative priority" [18].

The published markets are plain about their limits. The 2009 market saw some users pay large premiums for dearer pools, because moving a job costs engineering work (Stokely et al., 2009). The 2026 preprint doesn't claim that honest bidding is each team's best move. It lists gaming risks, and caps bids so that teams are "unable to hoard credits" [18]. An earlier paper asks who sets a market's goals, and how to price resources that depend on each other (Shneidman et al., 2005). Both markets priced compute that a job can leave. Memory behind a stateful service is harder to bid away [argued].

For sharing above a floor, one published rule has the property a planner wants. Under dominant resource fairness, "a user cannot increase her allocation by lying about her requirements" (Ghodsi et al., 2011). It was built for cluster jobs across several resources, not for stateful memory held for quarters. Treat it as a candidate for the sharing rule above a floor, and test it in shadow [argued].

**So, for this shortage** [argued]: rank with floors, and post the shadow price to inform and to reward. Try a market only on the fungible slice: memory any team can use as well as another. That slice is shelf memory inside its grace window, and the preemptible class.

**The same game, outside** [argued]:

- **Makers and buyers.** Makers remember the busts. One said it aims to "minimize the risk of oversupply" (PC Gamer, reporting a maker's investor call, December 2025). So a long agreement does two jobs. It is the buyer's place in line, and the maker's test of whether the demand is real.
- **Buyer against buyer.** In 2024 one provider's chief executive said of AI spending: "the risk of underinvesting is dramatically greater than the risk of overinvesting" (earnings call, July 2024). When every buyer reasons that way, each one's safe move builds the glut they all carry. The last row of the [regret table](#what-the-public-record-says-as-of-december-2026) is this game's bill.
- **Provider and lab.** Kuantillion ranks Velloran each quarter, and Velloran renews or expands each year. That game repeats, so each side's record counts. [The lab's seat](case-kuantillion-memory-lab.md#a-provider-that-is-also-an-investor-and-a-rival) reads it from the other side.
- **The end game.** Cooperation rests on the next round. As the exit nears, the next round matters less, and holding pays again. Write what happens to credits and recalls at the exit, before anyone can see it ([when it ends](#when-it-ends)).

**Working if:** voluntary releases outnumber claw-backs, and every recall is honored. Asks run closer to later use each quarter. No rule's history window is still open when the rule is announced.

### The example: one quarter, three orders

Invented and illustrative, and not sized to any fleet. Kuantillion's suppliers confirm 100 PB of new server memory for the third quarter of 2027. Its four kinds of demand ask for 130 PB. The annual plan set floors that add up to 65 PB. Here they rest on three tests: contracts in full, serving at what live products need after their own levers, and research at one committed run. The tests are illustrative [argued]. The forum ranks the other 35 PB. A smaller fleet can read TB for PB; the shape holds.

| Demand | Ask (PB) | Floor (PB) | Order 1: research first | Order 2: cloud growth first | Order 3: everyone bends |
|---|---|---|---|---|---|
| Cloud customers under contract (Velloran: 15) | 40 | 40 | 40 | 40 | 40 |
| Own AI products, serving | 30 | 20 | 30 | 30 | 26 |
| Own AI research and training | 35 | 5 | 30 | 5, plus spare capacity | 14, plus spare capacity |
| Cloud growth on demand | 25 | 0 | 0 | 25 | 20 |
| **Total** | **130** | **65** | **100** | **100** | **100** |

What each order forgoes, at an invented $40 million of cloud revenue per PB per quarter:

| | Cloud growth forgone | Research forgone | Serving forgone |
|---|---|---|---|
| Order 1 | 25 PB, or $1 billion a quarter | 5 PB | None |
| Order 2 | None | 30 PB | None |
| Order 3 | 5 PB, or $200 million a quarter | 21 PB | 4 PB, met by smaller caches |

- **Order 1 costs revenue that recurs.** A customer turned away may sign elsewhere for years. One quarter's figure understates it.
- **Order 2 costs time.** One training run waits, or runs slowly on spare memory, and the next model is later.
- **Order 3 asks serving for its own levers first:** cache retention and model size (move 4). Nobody gets all they asked for.
- **Price both sides the same way.** At the shadow price, 30 PB of research displaces $1.2 billion of cloud revenue a quarter (rule 2). Revenue stands in for margin here, to keep the sums simple. Research goes first only if the company judges it worth more.

The dates matter as much as the split. At a four-quarter lead time, the 100 PB was ordered in the third quarter of 2026. The split between accelerator hosts and general servers is fixed at the build order (rule 6).

None of the three is right in general. The forum writes each cost in its log, a named executive chooses, and the choice is revisited next quarter. What goes wrong is choosing without the numbers [argued].

![Stacked bars in PB for one quarter. The ask is 130: contracts 40, serving 30, research 35 and cloud growth 25. The floors are 40, 20, 5 and 0. Supply confirms 100. Order 1 gives 40, 30, 30 and 0. Order 2 gives 40, 30, 5 and 25. Order 3 gives 40, 26, 14 and 20. Hatched segments show what each order forgoes. Illustrative.](figures/case4-floors-three-orders.svg)

*Illustrative.* The floors take 65 PB, and the forum ranks the other 35. Each order shows what it forgoes, hatched, before anyone chooses.

Before choosing, the executive asks for one page with three things on it [argued]. The first is each order's cost beyond one quarter. The second is which costs can be undone: a late run can be re-dated, and a customer who left may not return. The third is what the choice does to the revenue guide (rule 8). Then the executive chooses the order, and doesn't re-rank the asks beneath it ([leading through it](#leading-through-it-decisions-in-order)). The next thing that goes wrong is how the losing side hears it. Tell research, or cloud sales, before the log does. Give the reasons and the date of the next review ([the people who carry it](#the-people-who-carry-it)) [argued].

### The other seat: Velloran Labs' side of the contract

*The lab's planner, reading the same shortage from the other side.* Everything here is invented and illustrative, and this page's [argued] reading. Its shape follows deals labs announced in 2025: multi-year, multi-billion-dollar contracts for hundreds of thousands of accelerators. A first tranche falls due within about a year, with room to expand after (the lab's and the provider's announcements, November 2025).

[The lab's seat](case-kuantillion-memory-lab.md) goes further, on its own page. It covers the planner's delivery range, the finance lead's 2027, and the engineers' levers.

**What Velloran holds.** A firm contract, inside Kuantillion's protected row, the contracted demand served in full before anything is ranked: 15 PB of the 40 above. That row protects server memory confirmed for one quarter. It doesn't protect HBM, or hosts that slipped from earlier quarters [argued]. A firm contract is not a firm date. Each accelerator arrives with its HBM already stacked on it, and each host, the server the accelerators sit in, needs DRAM (ordinary server memory) of its own. When memory is short, the delivery slips, even though the contract holds.

**What Velloran needs memory for.** Three things, with different tolerances:

| Use | Memory it holds | How it bends |
|---|---|---|
| Training the next model | HBM on every accelerator, and host DRAM for data loading and checkpoints | It can wait, or run longer on fewer accelerators; the model ships later |
| Serving the chat product | HBM for weights and the KV cache; host DRAM when the cache spills | Shorter context, smaller batches, a smaller or quantized model ([degrade on purpose](#degrade-on-purpose)) |
| Research and evaluation | Whatever is left | It can run on spare capacity, preemptibly |

*In the table:* weights are the model's learned numbers. The KV cache is the working memory a model keeps for each conversation in flight. A quantized model stores its numbers at lower precision, so it takes less memory.

Each of the three needs flash as well: checkpoints, data and cache tiers ([who runs out first](#who-runs-out-first)).

Research is drawn small here. One estimate puts a lab's final training runs near a tenth of its research compute. Experiments take most of the rest (Epoch AI, March 2026). So read "training" as the run and the experiments that feed it.

**Five things the lab's planner does differently in a shortage:**

1. **Plan on the delivery range, not the contract date.** Ask Kuantillion for deliveries by quarter with a fill rate (the share of what was ordered that arrives by its due date), the way Kuantillion's own forum plans its supply ([longer lead times](#longer-lead-times-wider-errors)). A training run scheduled on the contract date is a bet.
2. **Split the asks by firmness.** Serving is firm. The training run is a commitment with a date. Experiments can be preempted, above a floor. Tell the supplier which is which. A lab that asks for everything as firm gets cut in the supplier's ranking with no say in what goes ([rule 1](#ten-rules-for-the-trade-off)).
3. **Free your own memory first.** The same levers work on the lab's side: KV cache compression, smaller context windows, quantized serving models, longer checkpoint intervals priced against the interruption rate ([move 4](#4-free-memory-in-the-fleet)).
4. **Spread the risk, and count its cost.** Renting from more than one cloud hedges one supplier's slip. Every move between clouds costs engineering time and data transfer, and some contracts reward concentration. Capacity bought late costs more. One analyst read a lab's blended accelerator-hour as rising from about $3.10 to $5.65 (Tunguz, November 2026, analyst's estimate). A supply agreement with a memory maker, as one lab signed in 2026, buys a place in line but no machines (The Next Web, June 2026) ([buying accelerators](buying-accelerators.md)).
5. **Agree the recall rules before the crunch.** If Velloran runs on Kuantillion's spare capacity, what comes back, how fast and with what notice? Write it into the contract, not the incident ([tool 7](#7-lend-memory-with-a-recall-date)).

**For example,** invented and illustrative. Velloran's plan counts on 400,000 accelerators by mid-2027: its first tranche and part of its expansion. Its plan gives 200,000 to serving, 150,000 to training and 50,000 to research.

| Delivered | Serving | Training | Research | What gives |
|---|---|---|---|---|
| 400,000: the date holds | 200,000 | 150,000 | 50,000 | Nothing |
| 340,000: 85% | 200,000 | 130,000 | 10,000 | Research moves to spare capacity. The training run takes about 15% longer |
| 280,000: 70%, Kuantillion's own fill | 190,000 | 90,000 | 0 | Serving frees 5% with its own levers. The run takes two-thirds longer |

The run times assume training time scales with accelerators, which a real run may not. Plan the model's date on the 85% row. Write the 70% row's choices down before it happens [argued].

[The lab's seat](case-kuantillion-memory-lab.md#2027-at-three-fills) carries these rows through 2027: the bill, the prepayment and cost per token.

**Where the seats collide.** Each row is a term to write into the contract, not to settle in an incident [argued]:

| Collision | Kuantillion wants | Velloran wants | A term that settles it |
|---|---|---|---|
| Delivery | A range | A date | A schedule by quarter with a fill rate, and a remedy below a stated fill |
| What "delivered" means | Chips shipped | Chips accepted in a cluster, with their memory, flash and power | An acceptance test, and billing from acceptance |
| Minimums and prepayment | Payment whatever arrives | To pay for what is delivered | Minimums that follow delivery; a prepayment credited first, and protected past a stated slip |
| Who goes short | Freedom to rank | No worse than Kuantillion's own AI | A written floor, and a sharing rule above it |
| The specification | Leaner hosts, less HBM per chip | The memory it sized its caches on | Notice of any change, and a price step |
| Storage | To count accelerators delivered | The flash it sized checkpoints and caches on | Flash per accelerator in writing, by class, with notice of any change |
| Length | Customer minimums that match what it owes memory makers | Room to leave if demand moves | Minimums that mirror the supplier terms, with a push-out right |
| Options | Orders placed four quarters ahead | To decide late | Options that expire at Kuantillion's commit point (mechanism 13) |
| The forecast | Velloran's numbers, early | A rival's planners not reading them | The forecast goes to planning only, behind a wall |
| A bridge | To offer older or in-house chips | The chips it contracted for | A dated substitute at an adjusted price |

**Where the two seats meet.** Kuantillion wants Velloran's asks split by firmness and its levers pulled first. Velloran wants dated deliveries with fill rates, and recall rules written down. Both are one agreement seen from two sides. The seed paper's claim that a coefficient is an agreement (Section 5) applies here between a supplier and its largest customer [argued].

## If you are not the largest buyer

*Where you sit, if you buy after the largest.*

Most readers aren't. A smaller cloud, a GPU cloud or an enterprise buys through a server maker or a distributor, after the largest customers are served. The SRE chapter's examples come from a hyperscaler, one of the few largest cloud providers. It says its principles "apply across all deployment environments (on-premises, hybrid, cloud, or hyperscaler), and you'll need to translate them to fit your specific scale" (Gordon, Kirby, Hixson et al., 2026) [7]. This section is that translation, for a memory shortage. The five moves still hold. Ten things change [argued].

1. **Your allocation is someone else's remainder.** Long agreements, contracts to buy set amounts over years, are reported to go mainly to the largest cloud providers (TrendForce News, April 2026). Ask your server maker what allocation it holds, and what share is yours in writing. If it won't say, ask whether memory is assigned to your order, and for a ship date for each line [argued]. Ask which part holds up any late line. In late 2026 one distributor reported small boot drives running short ([what the record says about flash](#what-the-record-says-about-flash)).
2. **A quote is not a price.** One server maker cut quote validity from 30 days to 14, and kept the right to adjust prices until shipment (The Register, February 2026). Treat an unshipped order as *uncommitted*: approved, but not yet answered by supply (Section 6.1). Budget a range, not a number.
3. **Flexibility is your currency.** You can't offer volume. You can offer a firm forecast, early orders and a list of substitutes you accept: densities (GB per module), speeds, suppliers, even a different server (Section 6.2 and Section 9.3). Each one makes you easier to fill. So does a forecast record that held. Makers were reported to check buyers' real demand in 2026 (Nikkei Asia, via TrendForce News). A buyer that orders what it uses is easier to believe [argued]. Do the same for drives: accept any model on your server maker's qualified list, the parts it has tested and approved in that server, by class ([three budgets](#three-budgets-not-one)) [argued].
4. **The fleet you own matters more.** Keep equipment longer, and plan it as a dated bridge. Size its spare modules, the plug-in memory boards kept for repairs, before you extend it: the older generation is near its end at two makers ([move 3](#3-secure-what-supply-you-can)) [argued]. Buy used or refurbished memory only through the gates in [Second lives](note-second-lives.md). One analyst's advice to owners was to stockpile, keep equipment longer or buy used (TechTarget, March 2026).
5. **A contract is not a price either.** Server makers reportedly sought up to 45% more for some AI systems already under contract (Financial Times, via TrendForce News, November 2026). One server maker told investors it uses "shorter quote commitment cycles" (ITPro, May 2026). Read the re-pricing clause before you sign, and record it in the commitment register (mechanism 11), the list of every supply promise and its terms.
6. **Budget the whole stack.** Memory moves the price of network gear, storage arrays and drives too. Re-quote every line of a build, not only the servers [argued].
7. **Size memory to the workload, not to the catalog.** One processor maker's advice is that "memory sizing should be workload-specific, not procurement-policy driven" (AMD, vendor, July 2026). A standard configuration for every server over-buys the short part. Measure first, as in move 1 [argued].
8. **Your retired servers are worth more than they were.** One IT asset disposal company reported average server resale values that "climbed 328% at legacy Cascade facilities and 417% at Sage operations" in 2025 (Sage, via Resource Recycling, January 2026). Read your disposal contract before the next retirement. If live servers of the same generation have empty memory channels, with no module in them, fill them first [argued].
9. **Test what you buy used.** Reports in 2026 described counterfeit consumer modules with "empty plastic chips" (Tom's Hardware, May 2026). That report covered consumer parts, not server ones. The gates in [Second lives](note-second-lives.md) apply either way: fit, platform, test.
10. **Don't plan on supply that others release.** In late 2026, when some buyers cut memory orders outside their long agreements, "North American CSPs quickly absorbed the resulting supply availability" (TrendForce, November 2026). Released supply goes to the largest buyers first.

**Scale the moves down** [argued]. Keep the memory ledger, even as a spreadsheet: what each service holds and uses at peak. Keep the dated baseline. Keep re-shaping, the memory gate on releases (tool 10), one tested degradation, and your supplier's dates on a commit-point map. One named decider can stand in for the forum. Skip the shelf's windows, the pooling knobs and the internal market until the simpler steps are running. The seed paper's advice for smaller settings applies: "Stop at the step where the next one costs more than it saves" (Section 12). [Settings](settings.md) explains how much of the discipline a setting needs.

**If one short part strands the rest,** price it at what it strands. For example, invented: a host with eight accelerators waits on its memory. That memory is worth the accelerators' idle revenue, not its spot quote, the price for whatever is for sale today. At a small buyer's volumes, the spot market can be the cheapest lever, where it was the dearest for Service X ([the lever ladder](#what-changes-in-the-numbers)). Test what arrives ([Second lives](note-second-lives.md)) [argued].

**If you rent instead of own,** the shortage arrives as a price rise, a quota or a stockout. One European provider raised prices for existing customers by up to 37% (Tom's Hardware, February 2026). Reserved cloud capacity has a lead time too. One provider takes future-dated reservations "between 5 and 120 days in advance," and may decline them [109]. It recommends asking "at least 56 days (8 weeks) in advance" [109]. Put that date on your commit-point map: the last day you can ask and still be served in time ([commit points](concept-commit-points.md)). Reserve the peak you measured, not a padded one: idle reservations cost money, and your provider can see them. A discount or spend commitment is a price term. Check whether it reserves any capacity. Managed databases and caches run on the same short shapes, so list them beside your instances [argued]. Three sections go further: [is renting insulation?](#is-renting-insulation), [how customers adjust](#how-customers-adjust-and-the-strain-it-puts-on-the-provider) and the customer's column in [APIs in a shortage](#apis-in-a-shortage).

**If you are an AI company renting from a provider,** you may compete with your provider's own AI for the same supply. Reporting on one lab's filing notes the same (The Register, November 2026). [The lab's seat](case-kuantillion-memory-lab.md) works it through. Read what providers have said in public, above. Ask for your firmness class in writing (Section 6.1). Hold capacity at more than one provider if the work allows ([buying accelerator capacity](buying-accelerators.md)) [argued].

**If you run accelerators,** the chip's own memory came with it, and you can't change it. Your lever there is what you load onto it: the model, its precision and how long caches are kept. The host is yours to specify. Write memory and flash for each accelerator, by class, into every order, and re-quote them [argued]. See the AI levers in move 4.

**If you also sell capacity,** you sit in both seats. Your customers will ask for the lab's terms: billing from acceptance, and minimums that follow delivery ([where the seats collide](#the-other-seat-velloran-labs-side-of-the-contract)). Your server maker keeps its right to re-price until shipment. So sell firm only what has shipped or holds a dated commit (rule 4), and write a price step that mirrors the one you accepted [argued]. [Planning capacity you sell](selling-capacity.md) covers the rest.

**Working if:** you know your supplier's allocation to you by quarter, and every order names the substitutes you accept. If you rent: your measured peaks are reserved inside the provider's window, and capacity errors are counted by shape.

## A streaming service in this shortage: Case 2

*Where you sit, worked through: a large buyer that rents most of its computing and owns its edge.*

[Case 2](case-popcorn-pajamas.md) describes Popcorn Pajamas, a fictional streaming service built from public figures. Its plan already strains under a flash shock. Flash is the memory chips in solid-state drives, which keep data when the power is off. This section asks what a memory shortage adds, and how each of its teams would change course. The case's figures are its own, rounded for illustration. Everything else here is this page's argument [argued].

### What the case already says

Four facts from the case set the stage ([the full case](case-popcorn-pajamas-full.md)):

- **Three estates on three clocks.** Caching appliances, servers that keep popular video close to viewers, live four to six years inside partner networks. A cloud fleet scales in minutes. A production estate follows shooting calendars.
- **The request path runs in the cloud.** Every playback start passes through it, and "both public peak failures broke here." The case's problem P4 says the same of headroom.
- **The cloud already runs short.** Teams have hit shortfalls of about 10,000 instances of one family in one region, covered by fallback families. Services are pre-scaled before known events, in one case from 25 to 300 instances.
- **Memory was already moving.** The case records a 64 GB server module going from about $450 to over $900 between late 2025 and early 2026.

### What a memory shortage adds

Case 2's shock hit flash, a part the appliances need. A memory shortage reaches the service from three directions at once.

1. **Through its cloud bill and its cloud stock.** The provider's own shortage shows up as memory-rich instance families that are scarce, repriced or both. Cloud prices rose in 2026 ([above](#the-link-one-wafer-many-markets)). The fallback families that saved the 10,000-instance shortfall may carry less memory per core.
2. **On the request path, at the peak.** Manifests and playback starts run on caches and stores in the cloud. Those caches are capacity caches, in the SRE book's sense: the service can't carry its load without them ([what each lever risks](#what-each-lever-risks)). A live event is the worst time to find a cache was trimmed.
3. **In every new appliance.** Each box carries memory as well as flash. The case's bill of materials rose about 2.7 times, driven by flash. It does not break out the box's memory.

Region failover makes the second point sharper. The case computes about +33% load on each surviving region when one of four is lost. That headroom is memory too. In a shortage it is the first thing a team is tempted to give back.

### Is renting insulation?

Partly. Renting shields the base and exposes the peaks [argued]. The SRE book's second edition explains why. It warns that "the very events driving your traffic spikes might simultaneously strain your cloud provider's resources." The provider "may not be able to meet every uncontracted customer demand." Capacity already spun up is "far more reliable and expedient during major cloud disruptions than relying on autoscaling" at such a moment (Gordon, Kirby, Hixson et al., 2026) [7].

**Where renting shields it:**
- **The provider carries the inventory risk.** Popcorn Pajamas signs no allocation with memory makers, holds no price floors, and owns no memory bought at the peak.
- **It can move.** Its stateless work, which keeps no data of its own between requests, can switch families, sizes or regions in hours. Stateful work, and data tied to a region, move slowly. An owner waits out a lead time of four quarters.
- **Its appliances are flash-bound.** Memory adds to each box's cost, but doesn't set its design.

**Where renting exposes it:**
- **It doesn't choose who goes short.** In Kuantillion's [three orders](#the-example-one-quarter-three-orders), cloud growth on demand has a floor of zero. It is the first class cut when the provider favors its own AI or its contracts. Reserved capacity sits in the protected row, "under contract." Bursts don't.
- **Live is partly a burst.** The case already books "reservations and preferential allocation for known high-demand periods." Whatever pre-scale rides on demand, such as the 25 to 300 instances, lands on the night everyone else peaks too.
- **It pays the price without the levers.** Providers raised prices in 2026, for existing customers too ([above](#the-link-one-wafer-many-markets)). An owner can claw back memory, reuse modules or run a bridge. A renter has no hardware levers. Its levers are in software: right-sizing, family choice, its own caches, the product dials (move 5) and the memory gate on releases (tool 10).

Its own adjustments add to the provider's strain too ([how customers adjust](#how-customers-adjust-and-the-strain-it-puts-on-the-provider)).

So move the peaks into the protected row. Put the live calendar's memory into reservations or capacity agreements before the provider's commit point. Leave the quiet hours on demand. A renter's commit point is the provider's, not its own [argued].

### How each team changes course

The case's planning team recommends; other teams buy, install and host. Each of them moves:

| Team | Before the shortage | What changes |
|---|---|---|
| Capacity planning (the director) | One 12–18-month trigger; Finance & Strategy sets the envelope | Re-baseline the plan ([first, re-baseline the plan](#first-re-baseline-the-plan)). Add memory as its own row on the commit-point map, beside flash, ports and host consent (mechanism 13) |
| Stream planners | Own one stream end to end, in bytes and Gbps | Add a memory coefficient to each stream: per concurrent stream on the request path, per session for games. A stream with no memory coefficient can't say what its growth costs |
| Fleet planner | Refresh, end of life and total cost of ownership | Treat life extension as a bridge with a date. Check each extended box against the live peak, not only the catalog [argued] |
| Modeling planner | Models and back-tests | Add the memory ledger for the cloud fleet: allocated, used at peak, cold, by family. Rented memory is still memory held |
| Cloud and platform engineering | Reserved for stateful, reserved plus on-demand for stateless | Reserve memory-rich families for the live calendar, at the commit point. Map each fallback family by memory per core, not only by cores. Right-size before reserving ([move 1](#1-measure-the-memory-you-hold)) |
| Request-path owners | Starts and manifests, outside most capacity plans | Name every cache on the path as latency or capacity. Never trim a capacity cache before a live event. Warm caches before failover drills |
| The appliance team | Flash-bound box, about 79% of its bill | Order memory and flash under one agreement, with the substitutions written in. Don't cut memory per box to save cost until live serving is tested on the smaller size |
| Live | Pre-provisioned by prediction, two cloud regions per event | Declare each event with its memory, not only its bitrate (mechanism 12). Book the pre-scale as a reservation, not a hope |
| Machine learning and data | The recommendation model "stopped growing because of serving cost" | That is already the memory discipline. Keep model size and cache retention as dials (move 4), priced at the shadow price |
| Games | Staged investment; admission control at peak | Recompute owned against cloud with memory at its new price. Keep the admission policy as the declaration (Case 2, P7) |
| Production | Calendar bursts; cloud GPU workstations | Shoots can't move, so their memory is a floor. Reserve it ahead of the slate, not in the week |
| Host partnerships | Augments inside partner networks | Partners buy servers and routers too. Ask each host for its own memory and component dates before promising an augment (Case 2, P6) |
| Finance | Rights signed into the 2030s | Price each new right with memory as well as flash, as a cost range before signing (Case 2, P14) |

### One number to watch: the games breakeven

The case puts owned game servers ahead of cloud above about 15–20% average utilization. Its point estimate, on inputs the case marks as speculated, is $0.07 per slice-hour (one share of a game server's GPU, for one hour) owned at full use, against about $0.42 in the cloud, or about 17%.

Memory moves that line. For example, if memory makes the owned server 20% dearer and cloud prices don't move, owned costs about $0.084 per slice-hour. The breakeven rises to about 20% (0.084 ÷ 0.42). If cloud GPU prices rise by the same share, the line doesn't move at all. The 20% is invented; the method is the point.

### Where Case 2's open problems meet this one

The case's [practice page](case-popcorn-pajamas-practice.md) ends with seven places where the practice needs new work. Three of them get harder:

- **Components that appreciate** (item 6). Flash rose in price while held. Memory did too. The rule for when buying ahead stops now covers both.
- **The request path as supply** (item 3). A memory shortage lands on the request path first, because that is where the caches are.
- **Censored demand** (item 2). A games team that rejects sessions at peak hides its own demand. A shortage tempts it to reject more, and to read the drop as falling demand.

**Working if:** every stream has a memory coefficient. The live calendar's memory is reserved at its commit point. No capacity cache on the request path is trimmed without a test.

## APIs in a shortage

*Where you sit, seen through the interface: what customers see, and what providers sell.*

Customers meet a shortage through APIs, the interfaces their programs call to rent servers and send requests, before any planner calls them. Nearly every mechanism in this page has an API face: a floor is a reservation, the preemptible class is interruptible capacity, a named gap is a capacity error. This section maps them, from the providers' own public documents, quoted for their terms only. The mapping and the advice are this page's [argued].

### Two planes

- **The control plane** provisions capacity: create, resize, reserve. In a shortage it fails with capacity errors, and it throttles callers who retry too hard.
- **The data plane** serves requests. In a shortage it fails with overload, rate limits and slower answers. AI inference is where memory shows most directly, because every request in flight holds accelerator memory.

### Capacity is not quota

Quota is permission. Capacity is hardware. For more on stockouts, the SRE book's second edition points to two public guides. They are by Lauren van der Vaart for Google Cloud (2022) and Pappu Yadav for Microsoft Learn (2025) (Gordon, Kirby, Hixson et al., 2026) [7]. All three large clouds document the difference:

- **AWS** returns `InsufficientInstanceCapacity` when it "does not currently have enough available On-Demand capacity to fulfill your request." Its advice is to wait, ask for fewer instances, drop the zone, or try "a different instance type" (AWS documentation).
- **Google Cloud** returns codes such as `ZONE_RESOURCE_POOL_EXHAUSTED` when a zone lacks the hardware. It says more quota won't fix them. Some errors list other zones to try (Google Cloud documentation).
- **Azure** returns `AllocationFailed`: "We do not have sufficient capacity for the requested VM size in this region." It adds a warning: "When an allocation has a large number of restrictions, there's a higher chance of failing to find free resources since the available resource pool is smaller" (Microsoft documentation).

So a granted quota is an *uncommitted* approval, in the seed paper's sense (Section 6.1). The memory-rich shapes fail first in this scenario. And every constraint a customer adds narrows the pool: fungibility (the freedom to take any equivalent machine) spent on the customer's side ([supply that won't swap](#supply-that-wont-stretch-and-wont-swap)).

### What providers sell, and what it becomes in a shortage

Providers already sell the page's mechanisms as products:

| Product | What the provider says it is | This page's mechanism | In a memory shortage |
|---|---|---|---|
| On-demand capacity | Whatever is free now | The row with no floor ([three orders](#the-example-one-quarter-three-orders)) | Fails first, on memory-rich shapes, at the peak |
| Capacity reservations | Azure: "On-demand capacity reservation enables you to reserve compute capacity in an Azure region or an availability zone for any duration of time" | A floor, the protected row | Sold out early; reserved-but-idle capacity grows as customers hold on |
| Scheduled capacity | AWS Capacity Blocks "reserve GPU-based accelerated computing instances on a future date" | A dated commit at the commit point (mechanism 13) | Peaks booked weeks ahead, inside the provider's window; the decision moves earlier |
| Interruptible capacity | AWS: "Amazon EC2 can interrupt your Spot Instance when it needs it back" | The preemptible class ([rule 5](#ten-rules-for-the-trade-off)) | Interruptions rise as memory tightens. The cheapest supply gets less dependable |
| Flexible requests | AWS: "you can specify a set of instance attributes that describe your compute requirements," such as minimum memory. Google Cloud's flexibility policy names fallback machine types | Fungibility kept on purpose | The customer's best defense: let the provider place you wherever memory is |
| Slower, cheaper inference | Some providers sell lower-priority tiers that are cheaper and slower. Batch is the documented example below | The latency-tolerance tag ([move 4](#4-free-memory-in-the-fleet)) | The provider sells off-peak memory to work that can wait |
| Batch inference | Anthropic's Message Batches: charged "at 50 percent of the standard API prices," most results within an hour; a batch expires at 24 hours | Moving work off the peak (move 5) | The cheapest way to buy memory-time |
| Cache retention | Anthropic's prompt cache: 5-minute writes at "1.25 times the base input tokens price," 1-hour writes at "2 times" | A retention rule priced in GB-hours ([move 4](#4-free-memory-in-the-fleet)) | A public price for keeping memory warm. Expect it to track memory's shadow price |

The last three are the clearest public signs that memory is priced by time as well as size. Holding context longer costs more; waiting longer costs less [argued].

### Overload and retries

In a shortage, capacity errors and overload arrive together, at the peak. Retries decide whether a memory shortfall stays a shortfall or becomes an outage.

- **Retries add load exactly when load is the problem.** "When failures are caused by overload, retries that increase load can make matters significantly worse." The same author recommends retrying "at a single point in the stack," and jitter that "adds some amount of randomness to the backoff" (Brooker, AWS Builders' Library, 2019).
- **Budget them.** The SRE book describes a cap of "up to three attempts" per request, with retries only while a client's retry ratio stays "below 10%." In its design, clients throttle themselves once requests run "K times as large as accepts," with K about 2 (Forero Cuervo, 2016).
- **Tag criticality in the request itself.** The same chapter found that "four values were sufficiently robust to model almost every service," from CRITICAL_PLUS down to SHEDDABLE. That is the criticality tag of move 4, carried on every call, so the server sheds the right work first.
- **The control plane has its own budget.** AWS throttles its EC2 API with a token bucket, returns `RequestLimitExceeded`, and recommends "an exponential backoff algorithm" with "a maximum number of retries" (AWS documentation). Autoscalers that retry capacity errors spend that budget fast ([how customers adjust](#how-customers-adjust-and-the-strain-it-puts-on-the-provider)).
- **Say when to come back.** A `Retry-After` header turns a crowd of retries into a schedule. Clients that honor it, and SDKs that default to it, keep the next minute calmer.

### AI inference APIs

Serving a model holds accelerator memory for every request in flight, and more for long contexts. When that memory runs short, the API says so. One provider documents a 529 `overloaded_error`, which "can occur when the API experiences high traffic across all users." It adds that "A sharp increase in usage can also cause a 429 even while you're under your rate limits" (Anthropic, API documentation).

In this scenario, expect three moves from inference providers [argued]:

1. **Tighter limits where requests hold the most memory:** long contexts, long-lived caches, many requests in flight.
2. **More tiers:** a protected tier for work that can't wait, and cheaper, interruptible or batch tiers for work that can.
3. **Prices that follow memory-time,** as cache retention already does.

### What a planner does with this

| As the customer | As the provider |
|---|---|
| Count capacity errors by shape, region and hour. They are a supply signal, not a bug | Keep capacity errors distinct from quota errors, in code and in words |
| Ask by attributes, with a minimum memory, not by one named shape. Drop constraints you don't need | Name alternatives in the error: other zones, other shapes |
| Reserve the peaks you can't miss; put what can wait on interruptible, lower or batch tiers | Price the tiers so waiting is worth it, and keep the interruptible tier honest about how often it interrupts |
| Retry at one layer, with backoff, jitter and a budget | Return when to retry, honor it in your own SDKs, and limit sudden ramps |
| Release reservations you no longer need, and say so early | Make release safe: priority to get it back ([how customers adjust](#how-customers-adjust-and-the-strain-it-puts-on-the-provider)) |
| For AI APIs, budget context length and cache retention like memory, because they are | Price long contexts and cache retention at memory's shadow price |

**Signals to watch,** for both sides: the capacity-error rate by shape and region, and the interruption rate of interruptible capacity. Add the idle share of reservations, overload and rate-limit errors, and the retry ratio ([what to watch](#what-to-watch-each-week)).

**Working if:** capacity errors are counted as supply data, every client retries on a budget, and work that can wait runs on the tiers built for waiting.

## What to watch each week

*Part 4 of 5: running it.*

A dashboard for the forum, the weekly meeting that owns the ranked list of who gets memory, while the shortage lasts [argued]. Fifteen lines, in five groups:

*Supply*
1. **The memory gap,** by shape, site and quarter, from the fulfillment ledger: each ask against what supply has confirmed.
2. **Allocation confirmed against ordered,** by supplier and quarter, with the commit points due in the next month.
3. **Late servers, by blocking part,** so memory shows up by name.

*The fleet*

4. **Utilization against the baseline,** with over-held, stranded and cold memory as shares of installed. Over-held is granted beyond peak use; stranded can't be used because the server ran out of something else; cold is held but rarely touched.
5. **Memory's shadow price,** what one more GB is worth to the plan, and its weight in the common unit (the NMU, which prices a machine's cores and memory together).
6. **Flash and disk headroom.** Free flash by class and pool, with confirmed deliveries beside it. Endurance used by lever, against its budget: flash wears out after so many writes. Disk reads per second per TB at peak, by priority class, with rebuild time.

*Efficiency as supply*

7. **GB freed by lever,** planned against landed, less the regressions that shipped ([tool 10](#10-catch-memory-regressions-before-they-spend-the-supply)).
8. **The efficiency pipeline,** GB by stage, weighted and landed.
9. **The shelf and the quota pool,** GB in, GB out and days waiting, by shape and site; the pooling ratio, TB lent out and hours of stockout ([tool 13](#13-pool-quota-and-know-when-pooling-breaks)).

*The floor*

10. **The field plan,** servers reworked per week against plan, and its slowest rate.
11. **The joint harvest,** GB of memory and TB of flash recovered from retiring servers per technician hour, side by side.
12. **Open bridges and spares.** Each bridge with its retire date and its penalty. Spare modules and drives against their floors, with repair time.

*Demand and risk*

13. **The split by kind of demand,** against its floors, with each override and what it cost.
14. **How customers are adjusting.** Reservation conversions, the idle share of reserved capacity, capacity errors, interruption rates, overload errors, the retry ratio, and requests moving between regions.
15. **Safeguards and degradation.** Every open draw on a safeguard, with its restore date. The degradation stage in force, and for how long. Tested contingency by stage, and forecast error at the ordering lead time.

If you lead, read five lines first: 1, 2, 5, 13 and 15 [argued]. They are the gap, the confirmed allocation, the shadow price, the split against its floors, and the safeguards. Read each as a promise against a delivery, and ask for its trend beside its level. [Leading through it](#leading-through-it-decisions-in-order) says how [argued].

## Running the response as a program

*Part 4, continued: who keeps the forum, the ledgers and the levers in step.*

The five moves have owners. The forum decides, the ledgers record, and engineering frees memory. Nothing above says who keeps those three in step [argued]. A lever lands late, and the bridge that waited on it quietly stays. A grant is made, and the memory can't be placed.

The seed paper gives the planning calendar to a "Planning program lead" (mechanism 9). This section gives that role its work in a shortage. Many companies call it a technical program manager. Like the planner, it sits in the middle, "usually owning no capacity and no budget" (Section 10). It owns the plan, the log and the calendar. It doesn't own the decisions [argued].

Why a program, and not an incident? The chapter's Meet case ran for a month as an incident response (Gordon, Kirby, Hixson et al., 2026) [7]. A public account by one of the chapter's authors describes "semi-independent workstreams" and "daily handover meetings" between two sites. Each responder named a "standby" (Schaevitz, 2020, provider's account). That shape held for a few months. A two-year shortage needs the same clarity, at a pace people can keep. Program management is the usual name for it: related projects run together, for a result none delivers alone (Ross and Shaltry, 2006, on PMI's standard). What follows is this page's proposal [argued].

**A one-page charter.** The sponsor signs it in week 1 ([one sponsor](#one-record-one-forum-one-sponsor)). Six lines [argued]:

- **The goal:** the dated gap in GB, by quarter, from the fulfillment ledger.
- **The scope:** what is in, and what is never in. The reserves, durability and security isolation stay out.
- **The sponsor,** and the named executive who signs overrides.
- **Who decides what,** as in the table below.
- **The cadence,** with one job for each meeting.
- **The exit:** the condition that ends the program.

**One decider for each decision.** A decision with two deciders has none [argued]. One well-known article puts the question in its title: "Who Has the D?" (Rogers and Blenko, 2006, consultants' article). The seed paper lists nine decision rights (Section 9.2). The table collects the ones this page already assigns:

| Decision | Who decides | Who is asked first | Where it is logged |
|---|---|---|---|
| The floors, the order above them, and any override | A named executive | The forum, with finance | The decision log, with the displaced claim |
| Each week's ranking inside that order; a degradation stage | The forum | Product owners | The decision log |
| A commit or a gap for each ask; every ask to a supplier | Supply chain | Planning | The supply plan of record |
| Reliability buffers, and the security reserve | Reliability and security engineering | Service owners | The log of draws on safeguards |
| A lever on a service, and its drain rate | The service owner | Platform teams | The efficiency pipeline |
| The field plan and its rate | Site operations | Service owners, for drains | The supply plan of record |
| The landing rule | Planning, with finance | The largest holders | The decision log |
| The plan, the log and the calendar | The program lead | Every owner above | The status page |

**A cadence with one job for each meeting.** The seed paper warns: "a forum that meets only when decisions are due gets executives; one that meets more often gets delegates" (Section 9.1). So split the work [argued]:

| When | What | Who |
|---|---|---|
| Weekly, before the forum | A working sync: hand-offs, dates that moved, items to escalate | The program lead, and a delegate for each owner |
| Weekly | The forum: decisions only, from a pre-read | The chair and the deciders |
| Monthly | Supply's commits and gaps, levers landed, readiness reviews due | Supply, planning and service owners |
| Quarterly | The supply review, the order, the bets and the exit triggers | The named executive, with the forum |

**One dated plan, and its critical path.** Each ledger on this page tracks one thing. The plan joins them by date. A U.S. government guide to schedules defines the critical path as "the path of longest duration through the sequence of activities" (GAO, 2015). A slip on that path moves the end date. A slip elsewhere uses up float, the slack before the end date moves, first.

Service X, the page's worked example of a shared document store, has one [argued]. Its bridge retires only after compression has held through a quarter-end peak ([the example](#the-example-through-2027)). Compression waits on a shadow scan, run to observe without acting, over a full business cycle. The bridge's rack position may be promised to arriving hardware ([what each lever risks](#what-each-lever-risks)). So the chain runs: scan, qualify, roll out, hold one peak, retire the bridge, free the position. For example, if the scan starts four weeks late, compression can miss the quarter-end peak. The next such peak is a quarter away. So four weeks lost early can cost three months of bridge. The four weeks are invented. X's reclaim has float, and this chain has none.

Four hand-offs slip most often [argued]:

- **Release to service.** A lever rides a platform release train, with its freeze dates.
- **Service to floor.** Re-population waits on drains the service owner sets.
- **Memory to flash.** A lever is booked only after the flash ledger confirms its class.
- **Grant to placement.** A grant counts when the memory is placed, not when the forum votes.

**One log, with four kinds of entry** [argued]:

- **A risk** may happen: the 70% fill falls to 60%.
- **An issue** has happened: a flash class read zero last night.
- **An assumption** is someone's judgment: compression stores at 3 : 1. Give it a test date.
- **A dependency** is a hand-off: the bridge waits on compression.

Each entry has one owner, a date and a next step. The seed paper sorts a review's lines in a similar way: a fact, an assumption or an ask (Section 10.4). The log doesn't copy the ledgers. It points to them.

**An escalation path with a clock.** Without one, the seed paper's failure returns: "Escalation by volume" (mechanism 10). Three steps, with illustrative clocks [argued]:

1. The two owners settle it, within two working days.
2. If they can't, the program lead takes it to the next forum.
3. If the forum can't decide inside its rules, the named executive does.

An escalation asks for a decision. It states the decision needed, the options, what each forgoes, and the date. An item past its date moves up a step on its own.

**One status page, coloured by rule.** A review of 14 studies of project reporting found that staff often soften bad news. It found that executives often ignore the bad news they do hear (Keil et al., 2014). So set the colours by rule, before anyone reports [argued]. For example, red means a date on the critical path has slipped past its float. It also means a safeguard is drawn with no restore date. The page holds five things: the gap against plan, what changed, the top risks, the decisions needed by date, and the next milestones. Its numbers come from the dashboard above. Leaders, engineers and finance read the same page, cut to what each needs (Section 10.4). Name one owner for words that leave the company, so customers hear one account.

**A readiness review before each first.** The SRE book describes a production readiness review. One of its aims is to "Verify that a service meets accepted standards of production setup and operational readiness" (Cruz and Bhambhani, 2016). The same book calls a launch checklist "a useful tool for ensuring reproducibly reliable launches" (Singh and Kirsch, with Rau, 2016). Borrow both for the shortage's firsts [argued]. Those are a lever going fleet-wide, a degradation stage declared for the first time, a harvested tier going live, and an automated rule leaving shadow. One page of questions:

- Has it run through a peak, a failover and a restart?
- Is the back-out timed, and is the memory it needs identified ([tool 7](#7-lend-memory-with-a-recall-date))?
- Has it declared its flash, by class?
- Who is on call, and who tells customers?
- Is the unwind page signed ([rules](#rules-start-stop-unwind))?

The decider in the table says go or no. The program lead convenes the review, and doesn't vote.

**Redundancy in people.** Give every role a named standby, as the Meet account did. Rotate the chair and the program lead on a schedule. The seed paper says the same of brokering: "log every trade and rotate the role" (Section 10.4).

**An exit, written in the charter.** A program ends; the discipline stays [argued]. Close it when the supply plan shows no gap for two quarters. That is the test this page uses to retire the GB budget ([when it ends](#when-it-ends)). Hand the ledgers, the gate and the baseline to the standing cycle, each with an owner. End the hold, the stages and the bridges on dates. Then write the review: what the program got wrong, and what stays.

**For a smaller fleet,** one person holds all of it: one page, one list and one decider ([if you are not the largest buyer](#if-you-are-not-the-largest-buyer)).

**Working if:** every decision has one named decider, and every lever's date shows what it waits on. No item sits past its escalation date. The status page has turned red before a date was missed, not after.

Two things no line shows: whether teams believe the list, and how tired the forum is. Ask both aloud, once a month ([the people who carry it](#the-people-who-carry-it)) [argued].

## What goes wrong

- **Padding to the supplier.** Teams inflate forecasts to win allocation. The supplier sees it and discounts all of them.
- **An order nobody stated.** If the order is never written down, cloud customers learn it from stockouts. Trust goes before revenue does.
- **Two pools, two planners.** If each side pads to protect itself, the company bids against itself at its own suppliers.
- **A queue with no date.** Training is told to wait, and nobody says until when. The delay becomes a cut that no one decided.
- **A guide nobody re-cut.** The forum moves memory from cloud growth to research, and the revenue guide stays where it was.
- **A pro-rata split.** Everyone gets 70%, and the launch that mattered most slips with the rest.
- **Efficiency booked as savings.** Finance takes the freed memory. Teams stop freeing it.
- **Compressing the wrong memory.** Hot pages compressed to hit a target slow the service down. Measure coldness first.
- **Freed memory paid for in disk.** A cache shrinks, misses fall to flash and disk, and rebuilds slow at the bottom priority. Nobody connects the two until a second drive fails.
- **Freed memory paid for in endurance.** Offload and cache tiers write the same drives every day. The pool shows free TB until a cohort wears out together.
- **Flash planned in TB only.** The ledger balances, and the class that takes writes is at zero.
- **A price forecast read as a delivery.** Flash is said to be getting cheaper, so nobody confirms the allocation. The cheap drive isn't a qualified one.
- **A second source started on the day it was needed.** Qualification, testing a new supplier's part in your servers, takes two quarters, so the gap lasts two quarters.
- **Two harvest programs.** Memory and drive programs each send a crew to the same server. Twice the tickets and visits, and the second crew finds the rack empty.
- **A trend nobody owns.** The forum fights over every declared launch, while renewals and top-ups roll last year's grants forward untouched. The organic path quietly takes the supply.
- **A claw-back that teaches hoarding.** The sweep takes memory and gives nothing back at the next peak. Teams learn to touch memory to keep it.
- **A ratchet on the reward.** A team frees memory, and next year's grant falls by the same amount. Its next lever stays in a drawer.
- **A price with soft budgets.** Memory is priced, budgets are topped up on request, and the largest organization outbids the rest.
- **A regression that eats a lever.** A release adds a few percent per unit of work, at the next peak, after a lever has landed. The pipeline says the memory was freed; the fleet says otherwise.
- **A tier sized to the harvest.** Memory expander cards are built for every module that passed its test. Half the hosts have too little cold memory to fill them.
- **Memory pulled before the drives are clean.** The urgent part leaves first, and the server can no longer run its own sanitization.
- **Counting a lever twice.** Freed memory booked as supply and also left in the old coefficient inflates both plans.
- **Bridges that never retire.** Old machines kept "for a quarter" are still running in 2029, failing more often each year.
- **Spares harvested into supply.** Every good module goes to re-population. The next failed module waits a week for a part, and a bridge machine sits dark.
- **Buying the high at the top of the cycle.** Long agreements with price floors become liabilities when prices fall. Memory is a cyclical market, as above.
- **A pool sized on a calm year.** Last year's peak of sums set the buffer. One launch lifts every tenant on the same night, and the pool runs short.
- **A stage that became the plan.** Light was declared in March and nobody turned it off. Product owners learn in September that pre-fetch has been off for half a year.
- **Contingency booked untested.** The plan counts 80 TB of degradation. The drill frees 31.
- **A relaxed level nobody restored.** An internal target was eased "for the shortage," with no date. A new service is built on the eased level.
- **A program with no keeper.** Every move has an owner, and nobody owns the dates between them. Compression slips, and the bridge it was to retire is still running a year on.
- **Green until the week it turns red.** Each team reports its own lever as on track. Nobody asked what each was waiting on.
- **The security reserve raided.** It looked idle for two quarters, so a claw-back took it. The attack came in the third.
- **A forecast fitted through the break.** The trend reads a landed lever as slower growth, and next year's order comes in short.
- **The people run out first.** A two-year shortage is a long incident. The chapter's Meet case found that "The most critical signal was our people," and lists "Pay attention to burnout" among its lessons (Gordon, Kirby, Hixson et al., 2026) [7]. Rotate the forum's roles, and keep redundancy in key people, not only in servers.
- **A cut learned from the log.** The ranking was fair, and nobody called. The team stops offering levers, and its next forecast comes in padded.
- **A hallway deal nobody logged.** Two owners trade 20 TB on trust. A third learns of it at the peak, and the forum has a rival.
- **Escalation by volume that worked once.** One loud ask moved the cut line, off the record. Every team learned how to ask.

## What earlier shortages taught

*Part 5 of 5: looking ahead.*

Three public cases, and what a planner can take from each. The readings are this page's [argued].

- **Memory, 2017 to 2019.** The last long memory boom ended fast. Gartner forecast that the average DRAM (server and PC memory) price would fall 42.1% in 2019, as supply overshot and cloud demand paused (The Register, July 2019). *The lesson:* the fall is steeper than the forecast made at the top. Sign the price floor with that in view.
- **Chips, 2021 to 2022.** The U.S. Commerce Department found buyers' median inventory of scarce chips had "fallen from 40 days in 2019 to less than 5 days in 2021." It named the bottleneck: "wafer production capacity." *The lesson:* when the constraint is fab capacity, no buyer's urgency creates supply. Orders placed twice only hide real demand (Section 6.2).
- **Hard drives, 2011.** Floods in Thailand, which then assembled "about 40 percent of the world's hard drives," cut supply for months. A year later, one consultant said prices "have not dropped to preflood levels since" (IEEE Spectrum, November 2012). One study measured price rises of "as much as 38%" (Nikolsko-Rzhevskyy et al., 2023). *The lesson:* production recovers before prices do. Plan the exit on the price you pay, not on the news of new supply.

One pattern runs through all three. A shortage teaches buyers to over-order, and the glut that follows is made of those orders [67]. Not all of it is strategy: in experiments, some players over-order where it can never pay ([the game underneath](#the-game-underneath-prices-queues-and-honest-asks)). The planner's defense is the same each time: send the base, hold the high as options, and know the cancel dates (Section 6.2).

## Engineering out of it, by quarter

*Extends move 4 and the regret table: what engineering can land by when, and what you'd regret if the shortage ends early.*

An engineer who reads this far asks one question last: can we engineer ourselves out of this? The SRE book's second edition uses the phrase for elastic services: "engineer ourselves out of capacity planning altogether" (Gordon, Kirby, Hixson et al., 2026) [7]. In a memory shortage, the answer has a date on it [argued]. Engineering frees memory in quarters, and the shortage is measured in quarters too. A lever that lands after the peak frees memory nobody is short of.

So sort engineering by when it lands, before you sort it by how much it frees [argued]. The horizons below are this page's judgment. Yours depend on your release trains and your order book.

| Horizon | What can land | What it can't do |
|---|---|---|
| The first quarter of 2027 | Settings and policy, on the hardware and software you already run | Close the gap alone |
| The second and third quarters | Software that needs engineering: a new kernel, a new runtime, a changed AI model. Orders not yet built, re-specified | Add a tier you haven't ordered |
| The fourth quarter and after | New tiers, new server designs, re-architecture | Help with the 2027 peak |

### The first quarter: settings, not projects

Nothing new gets built in three months. What lands is a setting, on a system that already has the switch [argued]. A setting is still a lever. Lend the GB it frees with a recall date until it has held through one full peak. Grant it firm only afterwards ([the rule for back-out](#what-each-lever-risks)). Four examples, the riskiest at the peak first:

- **Sizes and limits.** Reclaim and claw-back are settings ([tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)). Kubernetes made in-place resize stable in December 2025, so a limit can change without a restart. When a memory limit falls, the kubelet, Kubernetes' agent on each server, makes "a best-effort attempt to prevent oom-kills" (Kubernetes documentation). Best effort is not a guarantee. A limit set too low fails as out-of-memory kills at the next peak.
- **Runtime targets.** A garbage-collected runtime, one that frees unused memory in periodic sweeps, holds headroom by design. Go's guide, on its memory target (GOGC), says: "doubling GOGC will double heap memory overheads and roughly halve GC CPU cost, and vice versa" (Go documentation). A lower target buys memory with CPU, which isn't short here. Set it too low, and a program can stall in "constant GC cycles." That shows as latency, not as kills, so watch collector time beside kills.
- **Cold-page compression, where the kernel already has it.** Cap the pool first ([where the memory plan lands on flash](#where-the-memory-plan-lands-on-flash)).
- **Product and serving dials.** A time-to-live, a retention period, a replica count, a context cap, or a quantized variant that already passed its tests ([move 5](#5-shape-demand)).

### The second and third quarters: releases

These levers arrive as a release, through the regression gate ([tool 10](#10-catch-memory-regressions-before-they-spend-the-supply)). A release has a train and a freeze. Put each lever's train date on the program plan, and count back from the peak it must hold through [argued].

- **Allocators,** the code that hands out memory inside a program. Google redesigned its allocator and measured "a 3.4% reduction in RAM usage for the entire fleet" (Zhou et al., 2024). An earlier change reduced RAM use by 2.4% across eight applications (Hunter et al., 2021). Both took years to build. Adopting a released allocator takes a release [argued].
- **Runtimes.** Java 25 made compact object headers a product feature. In one setting, a benchmark used "22% less heap space and 8% less CPU time" (OpenJDK, JEP 519). That is a benchmark, not a fleet. Measure your own.
- **Offload under a cap, and automatic sizing** (move 4; [tool 9](#9-claw-back-unused-memory-onto-a-shelf-automatically)).
- **KV-cache compression.** One research system cut the cache's size "by 3.5-4.3x" for storing and sending it (Liu, Li et al., 2024) [Preprint]. Quality is tested per task.
- **Training memory.** Recomputing activations cut one network's memory "from 48G to 7G," for "30 percent additional running time" (Chen et al., 2016) [Preprint]. Splitting optimizer state across accelerators is a second such lever (Rajbhandari et al., 2019) [Preprint]. Many training stacks already use both. Check before you book either [argued].
- **Orders not yet built.** TrendForce reported that providers and server makers "reduced RDIMM capacities for server configurations during the first half of 2026." RDIMMs are standard server memory modules. So a configuration can change inside two quarters. A new design can't [argued].

### The fourth quarter and after: hardware and designs

- **A CXL tier:** extra memory on cards attached over a newer link, CXL, slower than the server's own. By one estimate, almost no servers used CXL in early 2025 ([reusing old memory](#reusing-old-memory-behind-a-new-interface)). In 2026, engineers at one provider described adoption in phases: expansion first, then small pools, then selective sharing (Berger et al., 2026). A tier started in January 2027 is a 2028 tier [argued].
- **Low-power memory in servers.** One processor maker plans to support it in a server chip "available in 2027." It says the memory's error handling "may initially constrain" where it fits (AMD, vendor, April 2026). It comes from the same wafers. It moves the shortage; it doesn't leave it [argued].
- **A smaller AI model, by distillation:** training a small model to copy a large one. One early result cut a model's size "by 40%, while retaining 97%" of its measured ability (Sanh et al., 2019) [Preprint]. Distilling spends training accelerators now, to save serving memory later.
- **Re-architecture.** Moving a store from memory to flash, or changing a data format, is a year's work and often one-way [argued].

### How far it gets Kuantillion

Invented and illustrative, in PB, and sized to no fleet. The quarter in [one quarter, three orders](#the-example-one-quarter-three-orders) is 30 PB short: 130 asked, 100 confirmed. For example, if that 30 PB recurs each quarter of 2027, the gap builds to 120 PB. The recurrence is an assumption. The fleet's installed base is an invented 1,000 PB. The table counts memory landed and placed, cumulative to each quarter's end.

| Lever | Q1 | Q2 | Q3 | Q4 |
|---|---|---|---|---|
| Reclaim, then automatic sizing | 6 | 14 | 20 | 24 |
| Runtime and allocator settings, then upgrades | 2 | 5 | 9 | 12 |
| Product dials: time-to-live, retention, replicas | 2 | 6 | 9 | 10 |
| Compress cold pages | 1 | 8 | 18 | 26 |
| Offload under a flash cap | 0 | 0 | 3 | 8 |
| AI serving, host memory | 2 | 4 | 6 | 7 |
| A tier of harvested memory | 0 | 0 | 0 | 2 |
| Less: the same GB counted twice | −1 | −3 | −6 | −9 |
| **Freed, cumulative** | **12** | **34** | **59** | **80** |
| The gap, cumulative | 30 | 60 | 90 | 120 |
| **Left to rank, bridge or degrade** | **18** | **26** | **31** | **40** |

Read it five ways [argued]:

- **In the first quarter you operate through.** Engineering frees 12 of the 30 PB. The ranked list, the bridges and the degradation stages carry the other 18.
- **The rate peaks in the third quarter.** Engineering frees 12, 22, 25 and then 21 PB a quarter, against 30 PB of new gap each time.
- **It closes two-thirds, not all.** By year end it has freed 80 PB, 8% of the installed base, against 120.
- **The last additions are the exposed ones.** Seven of the fourth quarter's 21 PB lean on flash and new hardware. Those land into the forecaster's bear case, in which prices start to fall in late 2027.
- **A smaller gap moves the answer.** For example, if the gap halves from the third quarter, the year's gap is 90 PB. The same 80 PB nearly closes it, and the fourth quarter's additions are the overshoot.

![Columns for the four quarters of 2027, in PB, cumulative. The gap grows 30, 60, 90, 120. Engineering has freed 12, 34, 59 and 80. Left to rank, bridge or degrade: 18, 26, 31 and 40. A band names what can land: settings first, releases in the middle quarters, hardware and designs from the fourth. A dashed line marks the forecaster's bear case before the fourth quarter. Illustrative.](figures/case4-engineering-by-quarter.svg)

*Illustrative.* Engineering frees 12 of the first quarter's 30 PB, and 80 of the year's 120. The fourth quarter's additions land where the forecaster's bear case begins.

The double-count row is the stacking rule in numbers ([what each lever risks](#what-each-lever-risks)). Heap slack shows up as over-held memory and again as a runtime saving. A shrunk cache held cold pages that compression had counted. A cold page can be compressed, offloaded or tiered, but only once.

Service X shows the same shape, smaller. Nothing here adds to X's ladder: its reclaim, its compression and its two dials are already in its pipeline ([tool 1](#1-keep-an-efficiency-pipeline-weighted-by-stage)). It closes its own 480 GB gap by the third quarter, with settings, CPU and one dated bridge ([the example, through 2027](#the-example-through-2027)). It buys no hardware, so it has nothing to unwind but the bridge. For example, if X had ordered a tier in January, the tier would land after X's gap had closed.

### Overshoot: what earlier shortages left behind

Engineering started for a shortage can land after it. If prices fall from the fourth quarter of 2027, three things can be left behind [argued]:

- **Hardware bought at the peak:** tier cards, controllers, and flash bought for offload.
- **A stranded design:** a server configuration, a tier or a data format shaped for scarce memory.
- **Complexity debt:** kernel settings, exemptions per service, a second code path, and more load on the people on call.

The public record has one clear case. Intel's persistent memory modules shipped in early 2019, the year DRAM prices fell ([above](#what-earlier-shortages-taught)). One analyst wrote that they "had to be sold at lower-than-DRAM prices" (Handy, 2022, opinion). Intel wound the business down in July 2022, with "a $559 million inventory impairment" (Tom's Hardware). The reading is this page's [argued]. A tier is worth the price of memory, less a discount. When memory gets cheap, the tier's margin goes first.

Three more cases show the other outcomes:

- **Software levers outlasted the price fall.** Meta's offloading paper, published in 2022, said its system "has been running in production for more than a year" (Weiner et al., 2022). It needed no special part.
- **Operating through left nothing behind.** In the 2011 hard-drive shortage, one storage provider pulled drives out of retail enclosures. It "farmed 5.5PB" in about three months, then stopped once distributors offered bare drives at decent prices again (Backblaze, provider's account, 2012).
- **Substitution by software was fast.** In the 2021 chip shortage, one carmaker kept building by "writing new firmware" for alternative chips (Supply Chain Dive, July 2021). The work took weeks, by its chief executive's account.

The glut that follows lands on stock, too. In March 2023, one memory maker wrote down $1.43 billion of inventory (Micron, provider statement).

### Two tests: start and keep

Split every lever's cost in two: what it costs to build, and what it costs to run [argued].

- **The start test.** Build plus run, against the price of memory over the lever's life. Use two prices: the shortage's shadow price, and the price you expect after it.
- **The keep test.** Run cost only. The build cost is spent.
- **The regret.** Build cost not earned back before prices fall.

For example, take Service X's ladder, per GB freed, per year. Build costs are spread over three years. The $1, $4 and $9 are the ladder's. The split into build and run is invented. So are the tier's $6 and the $18 below. For example, if new memory falls to $18 a GB, that is $3 a year over a six-year book life, the years its cost is depreciated over.

| Lever | Build | Run | Start it? | If prices fall from late 2027 |
|---|---|---|---|---|
| Reclaim | $0 | $1 | Yes, in any market | Keep: $1 beats $3 |
| Compress cold pages | $2.50 | $1.50 | Yes: $4 beats the $9 bridge | Keep: $1.50 beats $3 |
| Bridge past decommission | $0 | $9 | Yes, with a retire date | Stop on its date |
| A tier of harvested memory | $4 | $2 | Only as a bet: it lands in 2028 | Keep if built: $2 beats $3. The $4 is the regret |

At fleet scale the regret has a size. For example, a 20 PB tier at $4 a GB is $80 million a year of build cost, for three years. Size that like any bet (Section 6.5).

**The engineers can be the overshoot too** [argued]. A team pulled off product work for two quarters is a cost, even if every GB lands. Count it in the build column, at what the product work was worth ([tool 8](#8-fund-efficiency-work-from-the-price-it-beats)). Two things limit it. Most mid-year levers belong to platform teams, and land once for many services. And each passes the keep test, so the work still pays if prices fall. A lever that holds a product team past the turn date is a bet.

**Capability or crutch** [argued]. A capability helps the fleet measure or move memory in any market: the ledger, automatic sizing, the regression gate, pressure signals, quality tests for quantized models, a tested rollback. A crutch exists only because memory is dear: a bridge, a harvested tier, a cache cut below its knee, the size below which misses climb steeply, a degradation stage held for a quarter. Build capabilities to last. Build crutches with a removal date.

### Rules: start, stop, unwind

**When to start** [argued]:

1. **Date the landing honestly.** Use the date the lever is landed, not rolling out ([tool 1](#1-keep-an-efficiency-pipeline-weighted-by-stage)). Add one full peak, for the back-out rule.
2. **Set the turn date from the signposts** ([when it ends](#when-it-ends)). With none tripped, use the earliest dated forecast. Today that is the bear case: the fourth quarter of 2027. When contract prices (agreed ahead for regular deliveries) stop rising, or spot prices (for whatever is on sale today) fall below them, set the turn two quarters out.
3. **Two quarters clear of the turn: start.** Build plus run must be below the shadow price. For Service X that is $9 until compression lands, and $4 after.
4. **Closer than that, or after: start only on the second price.** Build plus run must be below what new memory will cost per GB a year, over its book life. Otherwise it is a bet.
5. **Stage a bet's spending.** Fund design and qualification first. Order hardware at its commit point, not before (mechanism 13).

The rule cuts both ways. If the makers are right, and memory stays short through 2028, a tier that lands in 2028 pays. That is why it is a bet and not a mistake [argued].

**When to stop** [argued]:

1. Your supplier offers volume above allocation, or released allocation finds no taker. You are no longer rationed. Stop starting bets, and run the keep test on every lever.
2. A lever fails the keep test: its run cost is above what new memory costs per GB a year.
3. The landing date slips past the turn.
4. The lever lands under half its promise for two quarters (tool 1).
5. It causes out-of-memory kills, or burns a service's error budget, the unreliability it is allowed in a period.
6. The part it spends reaches zero: a flash class, a spares pool, technician hours.

**Write the unwind at the start** [argued]. One page per project, signed before any spending:

- **The switch,** and who may throw it.
- **The memory a back-out needs,** and where it comes from ([tool 7](#7-lend-memory-with-a-recall-date)).
- **The hardware.** What happens to cards, controllers and drives: redeployed, resold or left in place. The cancel date on every order.
- **The one-way doors.** A changed data format or a retired AI model can't be switched back. Keep the old path for a stated time.
- **The debt.** Every setting, exemption and code path the project adds, with a date to review each.
- **The coefficient.** An unwind changes memory per unit again. Log it and restate (mechanism 6).

### Reliability: engineering out, or operating through

The chapter opens with the parallel: "Capacity planning heavily parallels the concept of error budgets" (Gordon, Kirby, Hixson et al., 2026) [7]. Take it literally here [argued].

- **A lever is a change, and it spends error budget.** A service that has burned its budget takes no new lever this quarter. The forum moves that lever to the next service, and logs it.
- **Test a lever where its risk peaks.** That is the quarter-end peak, a failover and a restart, not an ordinary Tuesday ([what each lever risks](#what-each-lever-risks)).
- **Count the toil.** In the chapter's Meet case, "Pausing to build automation wasn't an option when traffic was doubling daily." Then, "after a month, the toil became unsustainable" (Gordon, Kirby, Hixson et al., 2026) [7]. A lever run by hand is a crutch. Give it hours, an owner and an end date.
- **Heroics are not a plan.** The chapter's words: "While heroics may be an option during a crisis, they are not a plan" (Gordon, Kirby, Hixson et al., 2026) [7].

Operating through and engineering out are different work. Operating through is the ranked list, the bridges and the degradation stages. The chapter says quick mitigations aren't "a viable long-term strategy," but they buy "breathing room" (Gordon, Kirby, Hixson et al., 2026) [7]. Engineering out removes the need. In the first quarter you mostly operate through. Spend the time it buys on the levers that land by mid-year [argued].

### From the lab's seat, and from a smaller buyer's

**The lab.** Velloran's short memory is on the chip, and its chips are short too ([the lab's seat](case-kuantillion-memory-lab.md)). Check which binds first. When the count of chips binds, levers that spend memory to save compute come first, and most are settings. Its other first-quarter settings are cache retention, context caps and checkpoint intervals. Its middle quarters are quantization and cache compression, each behind a quality test. Distillation and designs for less memory per chip land in 2028. Its overshoot is different: a model family shaped for scarce memory, in the year memory comes back [argued].

**A smaller buyer.** Your short input is engineering time. The chapter says that for small workloads, compute is "remarkably cheap compared to engineering time" (Gordon, Kirby, Hixson et al., 2026) [7]. A shortage narrows that gap. It doesn't close it [argued]. Stay in the first horizon: sizes, runtime targets, upgrades and data structures. The maintainers of one open-source store say a newer release is "up to 20% more efficient" than the one before (IT Brief, interview with a maintainer, March 2026). Don't build a tier.

**Working if:** every engineering project shows a landing date, a build cost and a run cost. Every bet has staged spending and an unwind page. No lever is rolling out on a service that has burned its error budget.

## When it ends

Shortages end, and this one will too. Plan the exit before it arrives [argued]:

- **Watch the agreements, not just the price.** A price floor, the lowest price a long agreement lets you pay, outlives the shortage that justified it. It is not a floor on the ranked list. Know each agreement's term and release clauses before you sign it (Section 6.2).
- **Keep the efficiency that passes the keep test.** A lever whose running cost beats the new price stays on. That covers reclaim, sizing and compression. A hardware tier may not pass ([two tests](#two-tests-start-and-keep)). Keep the coefficient restated.
- **Retire the bridges on their dates.** The deferred machines go first.
- **Unwind the incentives on notice.** Say in advance when the GB budget, the standing price and the credits end. A reward that vanishes without notice teaches teams to hold through the next shortage [argued].
- **Re-baseline on the way out, too.** The shortage-era plan is as wrong for the recovery as the 2026 plan was for the shortage. Pick a date, snapshot, and restart the forecast ([first, re-baseline the plan](#first-re-baseline-the-plan)).
- **Re-weight the common unit back down.** Memory's weight follows its price. Its shadow price falls to its weight once nothing is stranded (Section 6.1).
- **Close the program on purpose.** Hand the ledgers, the gate and the baseline to the standing cycle, each with a named owner. End the hold, the stages and the GB budget on dates. Then write down what the program got wrong [argued].
- **Expect an uneven fall.** IEEE Spectrum notes that "prices come down much more slowly and reluctantly than they go up." Yet the 2019 fall was steep once it came (see above). Plan for both: a slow start, then a sharp drop [argued].
- **Close the loans, and say what each team gave.** Return what was lent, restore every relaxed target, and report GB lent and freed by team. People plan the next shortage on what they remember of this one [argued].

**Signposts to watch monthly** [argued]. Most are public:

| Signpost | Where to see it | What it suggests |
|---|---|---|
| Contract price rises narrow, then stop | Analyst price reports | The turn is within a few quarters |
| Spot prices fall below contract prices | Analyst price reports | Contract prices tend to follow [argued] |
| Server shipment growth slows | Analyst shipment reports | Demand is easing; TrendForce's cases turn on this |
| Makers' inventory days rise | Makers' quarterly reports | Supply is catching up |
| Suppliers offer volume above allocation | Your own supply plan | You are no longer rationed |
| Quote validity lengthens | Your server maker | The sellers' market is ending |
| Released allocation finds no taker | Your supplier | Demand is easing. In late 2026 the largest buyers absorbed it at once |

**Write the exit triggers now.** For each signpost, write what you will do when it trips. For example: stop signing new price floors, let options lapse, and bring the oldest bridge's retire date forward. A trigger written during the shortage is a plan; one written after is hindsight [argued]. The executive who signed the bets signs the triggers too. Take each floor's cost, if prices halve, to the board while prices are still rising [argued].

**Six finance questions for the exit** [argued]:

1. **What do the price floors cost if prices halve?** Compute it per agreement, per year, from the commitment register (mechanism 11). Report it beside the shortage cost it insured against.
2. **Who carries memory bought at the peak?** Machines bought in 2027 carry 2027 memory prices for their whole useful life. Decide before the fall whether the internal rates charged to teams follow book cost or replacement cost. Otherwise teams will avoid the dear machines.
3. **When does the GB budget retire?** The GB allocation, a budget held in GB instead of dollars, exists because money stopped working: with supply rationed, more budget bought no more memory. Retire it when the supply plan shows no gap for two quarters, so it doesn't become a second budget.
4. **How fast does peak-price memory reach the margin?** One provider told investors that "rising memory prices would impact capital expenditures." The effect on margins would "build more gradually," over six years of depreciation (Microsoft, January 2026). So memory bought in 2027 is still on the books in 2033. Show that schedule beside the plan.
5. **What is harvested memory worth to the plan?** A retired server's modules are usually fully depreciated, and worth a lot. Resale values rose sharply in 2025 ([if you are not the largest buyer](#if-you-are-not-the-largest-buyer), item 8). For planning, value the parts cage, the stock of harvested parts, at what it would sell for, or reuse will look free. The books follow their own rule: under IFRS, "Inventories are measured at the lower of cost and net realisable value" (IAS 2). Keep the two figures apart, and agree with finance which one the reuse case is judged on [argued].
6. **When does a price floor reach the accounts?** A take-or-pay floor can end up costing more than the memory is worth to the business. Accounting rules may then treat the contract as onerous: under IFRS, "an onerous contract gives rise to a provision" (IAS 37). US GAAP has no general rule of that kind, and works topic by topic (KPMG, accounting firm's guide, 2020). Ask finance at signing how the test would run under your framework. Don't wait for the quarter prices fall. This is a question for accountants, not a ruling [argued].

## Leading through it: decisions in order

*For the executive who sponsors the response. This section adds no mechanism. It puts the page's decisions in order.*

Everything here is this page's reading [argued]. It builds on the [five decisions](pub-short-for-everyone.md#five-decisions) in Publication 1, and doesn't repeat them. The seed paper gives the brief: "Executives need one page of decisions" (Section 10.4).

### Six stages, and what to ask for at each

| Stage | What you decide | What to ask for first | What to leave alone |
|---|---|---|---|
| Week 1: call it | That this is a standing condition, not an incident. Who chairs the forum, and that overrides are yours (decision 2) | The dated snapshot, and the list of what can't move ([re-baseline](#first-re-baseline-the-plan)) | How the ledger is built |
| Month 1: the order | The floors, the order above them, the landing rule and the stages (decisions 1, 3 and 5) | Three orders, each with what it forgoes past one quarter. Every safeguard's owner and size | The ranking above the floors |
| Quarter 1: the bets | The size of each long agreement, prepayment and hardware project (decision 4) | Each floor's cost if prices halve. An unwind page for each project ([the rules](#rules-start-stop-unwind)) | The order in which levers land |
| Each quarter: the re-cut | Whether the order still holds, and what the revenue guide now says | One allocation table, shared with finance. The override log. Promised against delivered | Single grants and loans |
| A bad night | Nothing new: you signed the stages in advance | Afterwards: what was drawn, and its restore date | The declaration, which is the forum's |
| A signpost trips | Which exit triggers to pull, and when the GB budget retires | The keep test on every lever. Each bridge's retire date ([when it ends](#when-it-ends)) | The unwind itself |

The order matters, because each stage uses the one before. Floors need the snapshot. A bet is sized against demand already ranked. The guide follows the allocation. An executive who signs a five-year agreement in week one has skipped two stages.

### Reading the numbers

The [dashboard](#what-to-watch-each-week) has fifteen lines, and five are yours. Five habits make them readable:

- **Read each as promised against delivered.** Supply confirmed against ordered. Efficiency landed against planned. Give-back tested against declared. A level tells you little. The ratio and its trend tell you whom to believe.
- **Read the rate beside the total.** In the worked year, which is invented, engineering frees 80 PB. The gap still grows: 30 PB of new gap each quarter, against at most 25 freed ([how far it gets Kuantillion](#how-far-it-gets-kuantillion)).
- **Ask what would improve the number while things got worse.** Utilization falls when customers hoard. A lab's cost per token (a token is a small piece of text a model reads or writes) falls when research stops. A flash pool shows free TB with no endurance left.
- **Ask two times of every floor.** How long would supply take to restore it? How long can the product run below it? Supply-chain research calls the first the time to recovery (MIT News, May 2014).
- **Ask for facts, assumptions and asks, labeled.** The seed paper warns that a review that mixes them "becomes a status update" (Section 10.4).

### What to tell whom

Keep one set of facts, told at different depths. If customers hear "firm" and investors hear "constrained", one of them has been misled.

| Audience | Tell them | Avoid |
|---|---|---|
| The board | The order, and what it forgoes. Each bet's size, and its cost if prices halve. The exit triggers | A single end date for the shortage |
| Customers | Which capacity is firm, with dates. A range for the rest. Any degradation past the internal level, before it starts | "Firm" for anything supply hasn't committed (rule 4) |
| Investors | The constraint, by name. The guide as an allocation (rule 8). Long commitments, with their terms | A guide that assumes supply nobody has confirmed |
| Every team | The same weekly picture ([the safeguards](#then-re-check-the-safeguards)) | A different story for each organization |
| Suppliers | One voice, through supply chain (move 3) | A call on one team's behalf |

Three public points sit behind the table:

- **One provider already speaks this way.** Its finance chief called cloud guidance "an allocated capacity guide" ([what companies have said](#what-companies-have-said-in-public)).
- **Regulators have asked for numbers before.** In 2022, SEC staff published sample comments on supply chain disruptions. One asks companies to explain their mitigation, "and where possible quantify the impact to your business" (SEC staff, May 2022). That letter addressed another crisis. What you must disclose is a question for counsel.
- **Bad news lands better from you.** Research on "stealing thunder" finds that confessing before a third party reveals it "enhances trustworthiness" (Vaughan-Johnston et al., 2025). Those studies test people, not providers. A shortage is also no transgression. The read-across is this page's.

Calm needs preparation behind it. In early 2021, Toyota said chip shortages wouldn't disrupt its output significantly. Its continuity plan had "required suppliers to stockpile anywhere from two to six months' worth of chips" (Reuters, March 2021). A stock like that buys months, not immunity.

### Where to step in, and where to stay out

**Yours alone:**

- The order and its floors, and any re-set of a floor.
- An override, made as the seed paper asks: allowed, explicit and priced (Section 10.2).
- The size of each bet, and its exit trigger.
- What customers and investors are told.
- The people. A two-year shortage is a long incident. Ask who has rotated off the forum this quarter.

**Not yours:**

- Re-ranking single asks beneath the order.
- Spending the failure reserve or the security reserve on growth.
- Calling a supplier for one team.
- Declaring, or lifting, a degradation stage on the night.
- Asking for one date where a range is the honest answer.

Sort your time by whether a decision can be undone. Amazon's 2015 letter to shareholders separates one-way doors from two-way doors. The first kind deserves slow, careful decisions. The second can be made quickly, by small groups (Bezos, 2016). Here the one-way doors are a five-year price floor, funded capacity, a changed data format and a customer turned away. Settings, loans with recall, shelf grants and stage declarations swing both ways. Spend your hours on the first kind.

Watch your own override count. The seed paper's rule of thumb: "a forum overridden once a year is working. One overridden monthly is not the decision-maker" (Section 10.2). A shortage will raise the count. If it reaches monthly, join the forum instead of overruling it.

**Working if:** the board has seen each bet's cost if prices halve. The guide and the allocation table agree. No stage was declared from outside the forum. The override log shows what each override displaced.

## What AI and automation can change

*All five moves, run faster.*

The five moves and the tools above are old ideas: ledgers, prices, rules and trades. What algorithms change is how fast and how often they run, who does the routine work, and what can be predicted instead of waited for. A shortage that lasts two years is long enough to make that change pay [argued].

This section has three parts. First, what public work already shows. Second, the practice's own designs, built on top of it. Third, a path from manual to learning, and what must stay with people.

### Then and now

| | The usual way | With algorithms and automation [argued] |
|---|---|---|
| **How often the plan clears** | Quarterly, in a forum | Continuously, by a solver, inside rules the forum set |
| **How memory is sized** | By the request, padded | By a prediction of each workload's peak |
| **Forecasts** | Built by hand for the largest services | A first forecast for every service, reviewed by exception |
| **Reclaim** | A campaign, now and then | A daily loop: the claw-back rule runs itself |
| **Cold memory** | A project per service | A control loop that backs off when work stalls |
| **Packing heuristics** | Tuned by hand, rarely revisited | Searched for by AI, tested, then adopted |
| **Harvest and bridges** | Graded by test, chosen by age | Ranked by predicted failure |
| **The forum's papers** | Slides, built by hand | Answers to plain-language what-if questions |
| **Scenarios** | A base, a high and a low case | Thousands of simulated futures |

### What public work already shows

Ten shifts, each with a published example. The results are each author's own, on their fleets.

1. **From a quarterly plan to a continuous one.** Meta's RAS, as published in 2021, used a solver that "continuously optimizes server-to-reservation assignments," across "millions of servers." It re-planned "every few tens of minutes," with "close to 94% of servers" allocated as guaranteed capacity (Newell et al., 2021). The seed paper's heading says "A common unit prices; it doesn't clear" (Section 6.1). A solver can clear, matching every grant to real servers, inside floors, ranks and reserves people set. A learning layer can speed it up: one design beat a plain solver "by over 15%" and ran about 100 times faster [Preprint] (Chen et al., 2023).
2. **From sizing by request to sizing by prediction.** In one fleet, automatically sized jobs carried half the slack of manually sized ones: 23% against 46% (Rzadca et al., 2020, above). Microsoft's Coach predicted how each virtual machine's use rises and falls through the day. It let a platform "host up to ~26% more VMs" with "minimal performance degradation" (Reidys et al., 2025).
3. **From campaigns to control loops.** Meta's TMO, a system that moves cold memory to cheaper tiers, watched how much work stalled for lack of memory, and offloaded only while stalls stayed low (Weiner et al., 2022, above). Set the stall budget once per service, and the loop finds the GB every day.
4. **From reports to explanations.** A Microsoft research team built a tool that lets people ask an optimizer what-if questions in plain text. It answers "what-if scenarios" quantitatively, and was shown "on a real server placement scenario within Microsoft's cloud supply chain" [Preprint] (Li, Mellou et al., 2023).
5. **From hand-tuned heuristics to searched ones.** Google DeepMind reported that its AlphaEvolve agent found "a simple yet remarkably effective heuristic" for Borg's scheduling. In production it "continuously recovers, on average, 0.7% of Google's worldwide compute resources" (Google DeepMind, provider's account, May 2025). Packing is where memory gets stranded, so a better packing rule is supply.
6. **From a few forecasts to all of them.** Pretrained forecasting models now give usable forecasts for series they were never trained on. Chronos reported "comparable and occasionally superior zero-shot performance on new datasets" (Ansari et al., 2024). Every service's memory coefficient can have a first forecast. Planners review the exceptions.
7. **From reacting to failures to predicting them.** Studies test how well memory failures can be predicted from error logs. One used Alibaba Cloud's "more than three millions of records" of error data to compare seven classifiers [Preprint] (Wu et al., 2021). A prediction can help rank which modules to reuse, and which old servers to keep as bridges. Use it to rank, not to pass or fail a module [argued].
8. **From a committee to a market.** A 2009 paper from Google describes an internal market for quota. Users bid in "a simulated clock auction which determines uniform, fair resource prices that balance supply and demand." It reported, as preliminary results, "an efficient transition of users from more congested resource pools to less congested resources" (Stokely et al., 2009). The seed paper cites a later quota marketplace too [18].
9. **From an archive nobody reads to one that answers.** Microsoft researchers tested large language models on "more than 40,000 incidents," for "helping engineers root cause and mitigate production incidents" (Ahmed et al., 2023). A later system drew on "a year's worth of incidents" and reached root-cause accuracy "up to 0.766" (Chen et al., 2024). Both read past incidents to help with new ones. They rest on a habit the SRE book made common: the blameless postmortem, written so others can learn from it (Lunney and Lueder, 2016).
10. **From triage by hand to triage by agent.** The SRE book's second edition describes AI agents in a capacity crisis. They "autonomously triage alerts and pinpoint root causes, correlating signals across multiple systems to identify unanticipated interactions." It describes new capacity "provisioned and ready to work orders of magnitude more quickly." The SRE's role shifts to "the metaphorical pilot's seat," while "AI agents handle the heavy lifting of triage and data aggregation" (Gordon, Kirby, Hixson et al., 2026) [7]. In a memory crunch, the time to find a regression, a stuck grant or a stockout's cause is memory held idle. Faster triage shortens it. The decisions about who gets memory stay with people ([what doesn't change](#what-doesnt-change)) [argued].

### The practice's own designs, built on top

The published work covers pieces. The practice's contribution is to join them to the mechanisms above, with people kept at the decisions that matter. Eight designs follow. Each is this page's proposal, untested as a whole [argued].

**A. The agentic intake.** An agent drafts the intake with whoever asks for memory. It fills in the driver forecast (the business measure memory follows, such as users), pre-filled by a pretrained model, and the memory coefficient. It proposes a re-shaped ask by tier (tool 5), prices it at the shadow price, and files it with the cost of each order. A person approves.
*Needs first:* the memory ledger and a coefficient per service (move 1).

**B. The self-clearing shelf.** Predictions size each holder's need every day. The claw-back rule and memory loans run on those predictions (tools 7 and 9). A solver grants from the shelf in ranked-list order, inside the floors. The forum sees only exceptions: any grant above a set size, any override, and any shelf memory waiting more than a set number of days.
*Needs first:* written floors, ranks and exemptions (move 2), and a baseline to measure against.

**C. The learning lever ladder.** Each lever's landed GB, against what it promised, updates the pipeline's stage weights by lever type (tool 1). The shadow price then recomputes itself as levers land, and the bridge shrinks on its own.
*Needs first:* two quarters of promised-against-actual records.
*Caution:* two quarters and a few levers is a thin record. Pool results by lever type, and keep the starting weights until about ten levers have landed. The ten is illustrative.

**D. The memory twin.** A simulation of the fleet's memory, fed each night by the ledger. It runs the makers' and forecasters' cases, lead times and lever yields. It reports the chance of a gap by quarter, not one number. The forum tests a new floor or shortage rule in the twin before using it.
*Needs first:* the ledger, the supply plan of record (mechanism 11) and the efficiency pipeline.

**E. The signpost radar.** An agent reads the public record each week: the makers' quarterly statements and analysts' price reports. When an exit signpost trips, it posts the quote, the source and the trigger written for it. Exit decisions then start from evidence, on time.
*Needs first:* signposts and triggers written down (see "When it ends").
*Caution:* a person confirms each quote at its source before the forum acts on it. A reporter's summary can pass for a speaker's words.

**F. Failure-aware harvest and bridges.** A failure predictor scores each retiring server and each module. It ranks which to keep as a bridge, which to redeploy whole and which to harvest (Case 3 reading 5). It also grades harvested modules (tool 6).
*Needs first:* error logs kept per module, by serial number.
*Caution:* a field study found memory errors "dominated by hard errors" (Schroeder et al., 2009). So a plain rule on error history may rank modules as well as a trained one. Try the rule first.

**G. Bidding agents in an internal market.** Each product's agent bids for memory at what memory is worth to that product, inside floors people set. The market clears often, perhaps hourly. The forum watches prices, not individual asks. A rising price is the earliest sign of where memory binds.
*Needs first:* the shadow price (the lever ladder), agreed floors, and a budget for each agent. The budgets are the policy: whoever sets them has made the allocation. The one public market of this kind ran periodic auctions with people bidding (Stokely et al., 2009). This is the boldest design. Start it in shadow, beside the ranked list, and compare.
*Caution:* the published markets name their own limits ([the game underneath](#the-game-underneath-prices-queues-and-honest-asks)). Both priced compute, not memory behind a stateful service.

**H. The lessons reader.** A shortage brings work most teams have never done: bridges past decommission, re-packs at scale, smaller caches, harvests, new tiers. The fleet has done some of it before, somewhere, and wrote it down in postmortems nobody rereads. An agent reads the whole archive: incident postmortems, planning-miss reviews and change records. Before a risky lever starts, it finds the closest past cases. It lists what went wrong, the actions written then, and whether those actions were ever done [argued]. The SRE book's second edition asks for the same habit by hand: "Consider how capacity forecasting and uncertainty management contributed to incidents in your postmortems" (Gordon, Kirby, Hixson et al., 2026) [7].
*Needs first:* a postmortem archive it is allowed to read, and planning misses written up the same way as outages (Section 10.2). Most archives cover outages, not forecasts. Start writing planning postmortems now.
*Caution:* an archive reflects what got written down. Use it to ask better questions before a change, not to assign blame after one. A blameless archive stays honest only while it stays blameless.

Two cross-cutting rules apply to all eight [argued]:

- **Every automated decision carries a one-line reason and its cost,** readable by finance and the forum.
- **Every design starts in shadow:** it proposes, people decide, and the proposals are scored. It acts on its own only after its record is good.

### A path from manual to learning

Few fleets can start at the top. A path in five levels, each built on the one before [argued]:

| Level | What runs | What people do | What it needs |
|---|---|---|---|
| 0. Manual | Spreadsheets and meetings | Everything | Nothing new |
| 1. Assisted | Agents do the paperwork: intake, ledger reconciliation, stale-grant lists, lessons from past cases | Decide every grant | A clean ledger |
| 2. Automated within rules | The claw-back, loans and shelf grants run themselves | Set rules; handle exceptions | Written floors, ranks and exemptions |
| 3. Optimizing | A solver clears; the twin tests rules before use | Set and test rules; own overrides | A supply plan and a pipeline in data |
| 4. Learning | Weights, coefficients and heuristics update from results | Approve each update; audit the log | Two quarters of scored records |

Start at the level your ledger supports, not the level you want. A fleet that can't yet say what it holds isn't ready for a solver.

The quietest use may matter most day to day. Agents can do the paperwork: check every ask for a memory coefficient, draft the re-shaping review, reconcile the ledger each night, and list stale grants for the claw-back. That is level 1, and almost any fleet can start there.

### What doesn't change

Automation runs the rules faster. It doesn't choose them [argued].

- **The rules stay with people.** Floors, ranking classes, the shortage rule and the landing rule are agreed in advance, by the people with the decision rights (Section 9.2). The solver executes them. It never sets them.
- **A model's number is still an agreement.** A predicted peak or coefficient moves someone's plan. It needs an owner who accepts it, like any coefficient ([principles](principles.md)).
- **Mistakes spread faster.** The SRE book's second edition: "While rules-based automation can be trusted to deliver predictable and repeatable results, agents can behave in surprising ways" (Gordon, Kirby, Hixson et al., 2026) [7]. An automated claw-back that is wrong is wrong everywhere at once. Roll out in shadow first, one service and one site at a time, with a switch to turn it off. The far-memory and TPP (memory tiering) papers did the same.
- **Every move is logged with its reason.** The decision log records what the algorithm did and why, and every human override (mechanism 10).
- **Bad data gets worse faster.** An optimizer trusts the ledger. Build the ledger and the baseline first (move 1), then automate.
- **The tools use memory too.** Models that serve planners run on the same short fleet. They are small next to the savings, but count them.

**Working if:** the forum spends its time on exceptions, not routine grants. Every automated move can be explained from the log. Each loop has an owner and an off switch. Each design acts on its own only after its shadow record is good.

## Where we're unsure

Open questions, each an invitation. To take one up, open a discussion; the [join page](/join/) shows how.

1. **How much memory does a typical fleet hold idle or cold?** The published figures come from a few large operators, on their own workloads. The seed paper lists what else is unmeasured (Section 13). [unmeasured]
2. **How should a scarce dimension be priced when it can't be bought?** The shadow price is set by the next-best lever. The seed paper notes that a solver's outputs are one way to estimate it (Section 6.1). Nobody has published one that spans efficiency levers. [argued]
3. **How much allocation does a buyer's forecast record earn?** Suppliers say they ration. None publishes how. [unmeasured]
4. **When does a long agreement stop paying?** At what point in the cycle does a price floor cost more than the security it bought? [unmeasured]
5. **Does one driver move memory and accelerators together?** AI demand drives both. The paper warns: "Name the driver; don't infer independence from a low measured correlation" (Section 6.6). [argued]
6. **What is a delayed training run worth?** Cloud revenue has a price per TB. A research delay doesn't. Nobody has published a way to compare them. [unmeasured]
7. **Does the wafer ratio keep rising?** One maker says the gap between HBM and ordinary memory is widening. No public series shows by how much per generation. [unmeasured]
8. **How do harvested modules behave in a second life?** The published CXL design reports no error rates for its reused modules. Case 3 asks the same of drives. [unmeasured]
9. **What does a smaller cache cost in disk?** No public study links memory freed by shrinking caches to the read load it adds below. [unmeasured]
10. **How independent are a pool's tenants in a shortage?** The published pooling savings come from normal years. Nobody has published how the peak of sums moves when one driver lifts many services at once. [unmeasured]
11. **How much memory do degradation knobs really free?** Defcon's published savings are for resources in general, at 2 to 8% by product. No public study measures memory freed by feature knobs alone. [unmeasured]
12. **What do memory levers cost in drive life?** One fleet published a safe write rate for offload. Nobody has published wear by lever, or failure rates for drives stretched past plan under those writes. [unmeasured]
13. **Which flash is short when flash is called oversupplied?** Forecasts give prices and total bits. None publishes availability by class, capacity point and buyer. [unmeasured]
14. **Can a customer direct its own memory into a provider's builds?** One lab holds a supply agreement with a memory maker. No public source shows that memory assigned to a cloud's servers. [unmeasured]
15. **How large should a lab's research floor be?** The one public figure is a share of spend, at one lab. Nobody has published how to size it in a shortage. [unmeasured]
16. **How do people behave in a long internal allocation?** The studies on scarcity, hoarding and fair process come from other settings. No public study follows teams through a multi-year capacity shortage. [unmeasured]

## Where this comes from

Most of this page is the practice's own [argued]. That covers the scenario, the memory ledger, the lever ladder, the efficiency pipeline and the other tools. It covers the organic review, the forecasting comparison, the streaming service from Case 2, the field plan, the readings of Case 3, and how the two programs run together. It covers the disk tier and its priorities, and the planner's view of reusing old memory behind CXL. It covers flash in 2027–28: the two classes, the three budgets, the flash ledger and its ladder. It covers the uses of AI and automation, the eight designs and the path from manual to learning. The five moves are the practice's own too, as are their owners beyond the seed's mechanisms. So are the rules for trading cloud against AI inside one company. So are the operations notes, the risk table, the product dials, the signposts, the dashboard and the failure modes. So are the later tools: catching regressions, re-setting internal service levels, questioning isolation, and the seven knobs and pooling ratio of tool 13. So are the stages of degrading on purpose, booking contingency at tested TB, the planner's table for APIs, and the dissection of traffic. So are the three engineering horizons, the worked year, the start and keep tests, and the rules for starting, stopping and unwinding a project. So is the program frame: the charter, the decision table, the escalation clock, the status page and the readiness review. So is the reading of the shortage as a game, with its five ways to change what pays and its table of prices, queues and auctions. Each of these applies ideas others published, credited where it is used. What is this page's own is the application to a memory shortage.

**On whose work this builds.** This page stands on the work of others, and names them where it uses them. Its debts run widest to:

- **Site reliability engineering:** both editions of the SRE book. That means its editors, Beyer, Jones, Petoff and Murphy, joined by Leng and Huska for the second edition. It means the authors of the chapters used here, on service levels, overload, cascading failures, risk and postmortems. Above all, it means the second edition's capacity planning chapter, the source this page leans on most. Its authors are Andy Gordon, Chris Kirby, David Hixson, Dice Ephemera, Frank Szczerba, Jessica McCarthy, Katie Poskaitis, Nick Soda, Rob Whitaker, Samantha Schaevitz, Sierra Ventuleth, Stephanie Yan, Thais Melo and Thomas Voß, with Carmela Quinito. This page borrows its demand categories, its supply dimensions, its latency-tolerance tag, its crumple zones and its pooling. It also borrows its two case studies (Google Meet during COVID-19, and scaling for the AI age) and its principles. Its closing sentence could stand for this page too: capacity planning's "objective is to engineer systems that reduce the variance introduced by these risks while giving you as much flexibility as possible to avoid paying the full cost of simply buying your way out of the problem."
- **Cluster management and efficiency:** the teams behind Borg, Autopilot and overcommit by peak prediction at Google; TMO, Tectonic, Twine, RAS, Defcon and FBDetect at Meta; Coach, Harvest VMs and Pond at Microsoft; Netflix's load shedding; and the Amazon Builders' Library.
- **Operations research and forecasting:** Little's law; Eppen on pooling; Jordan and Graves on chaining; Lee, Padmanabhan and Whang on the bullwhip effect; Holt, Winters, Box and Jenkins, and Hyndman and Athanasopoulos on forecasting; Kahneman, Lovallo and Flyvbjerg on the outside view; Weinman on the economics of the cloud.
- **Capacity planning as a practice:** Hixson and Guliani's writing on capacity, and the seed paper's own sources.
- **The economics of allocation:** Cachon and Lariviere on allocating scarce capacity; Weitzman on prices, rationing and the ratchet; Axelrod and Hamilton on repeated games. Ostrom on commons; Jensen on budgets; Ghodsi and colleagues on fair sharing; Sterman and Dogan on phantom orders. Stokely and colleagues, and the quota marketplace's authors, on internal markets.
- **People and organizations:** Shah, Mullainathan and Shafir on scarcity; Kahneman, Knetsch and Thaler on the endowment effect; Sterman and Dogan on hoarding. Also Staw, Sandelands and Dutton on threat; Balliet on communication; Kim and Mauborgne on fair process; Edmondson on psychological safety; Daniels on fair limits; Rosen and Tesser on bad news.

Where this page adds something, it says so with [argued]. Where it doesn't, the credit belongs to them.

**Seed paper:**
- Section 3: published driver regression, and the SRE chapter's percentile forecasts with a target confidence level.
- Section 4: practical capacity.
- Section 5: the variance decomposition, volume against coefficient.
- Section 5.1: the grain problem, who caused the load.
- Section 5.2: re-baselining as a routine, and *k* set to cover one planned maintenance plus one unplanned loss.
- Section 5.3: restating a coefficient after a split, and the organic baseline.
- Section 5.4: a launch joining the organic baseline, and a reference class weighted toward a team's own record as it builds.
- Section 6: netting, and the reclaim that doesn't happen.
- Section 6.1: the common unit, the shadow price, stranding, re-shaping and firmness classes.
- Section 6.2: supplier rationing, padding as the rationing game, buying the base and holding options, fungibility spent down the chain, and substitution tables.
- Section 6.3: buffers, sized and owned; forecast errors that run in one direction; pooling by the square root, and the condition of independence; six kinds; a draw on stock as a debt with a date.
- Section 6.4: bridges and clearing.
- Section 6.5 and Section 6.7: lead times, commit points, supply stages and shortfall tolerance.
- Section 6.6: shared drivers, and the slipped launch as the common timing miss.
- Section 7: Service X, and its memory driver.
- Section 9.1: a cadence that commits only what each lead time forces; no surprises in the room; and whom a forum gets if it meets too often.
- Section 9.2 and Section 9.3: mechanisms 3, 4, 5, 6, 8, 10, 11, 12 and 13, the cut-line override, shortage rules, the landing rule and the rules for an automated sweep.
- Section 10: the planner who owns no capacity and no budget.
- Section 10.2: availability targets set by the business; shocks, the same briefing for every team, and re-baselining the plan.
- Section 10.3: relabeling, organic growth declared as a launch; capacity requests as budgets, with their games and counters.
- Section 10.4: the right of recall, the channel to challenge a coefficient, translating between audiences, logging every brokered trade, one page of decisions for executives, reviews split into facts, assumptions and asks, and rotating the broker's role.
- Section 12: a sales pipeline weighted by win rates by stage.
- Section 13: what is unknown, including how providers decide between internal and external demand.
- References used from the paper: [7] (the SRE chapter), [17] (Borg), [18] (a quota marketplace, preprint), [36] (transfer pricing), [6] (Hixson and Guliani), [9] and [10] (reference class forecasting), [13] (driver regression at one fleet), [56] (simple forecasting methods), [57] (Pond), [77] (limited flexibility), [79] (availability targets set by the business), [67] (the rationing game), [72] (Microsoft), [109] (cloud reservations), [31] (Meta's regional contracts), [81] (Eppen), [82] (pooling under heavy tails), [83] (Weinman), [85] (overcommit by peak prediction), [86] (power provisioning), [95] (gaming in budgets), [97] (governing a commons) and [A5].

**Related notes:** [Second lives](note-second-lives.md) covers reuse of parts from retired servers, and [Case 3](case-kuantillion-cloud.md) a flash shortage. [Case 2](case-popcorn-pajamas.md) is the streaming service worked through in Part 3. [Buildings at AI density](note-buildings-at-ai-density.md) covers the slowest layer.

**Sources.** These are new to this page, checked 10–11 December 2026. Reporting on the market is labeled with its outlet; provider statements are quoted for their terms only.

*The market:*
- Roach, J. (11 July 2026). *SK hynix says 2027 will be the worst year for memory shortage.* Tom's Hardware, quoting Reuters: https://www.tomshardware.com/pc-components/dram/sk-hynix-says-2027-will-be-the-worst-year-for-memory-shortage-forecasts-crunch-to-last-until-2030-ceo-shares-grim-outlook-on-the-day-sk-hynix-gets-listed-on-nasdaq
- Moore, S. K. (10 February 2026). *How and when the memory chip shortage will end.* IEEE Spectrum: https://spectrum.ieee.org/dram-shortage
- Hilson, G. (5 October 2026). *AI infrastructure demand keeps DRAM supply tight through 2027.* EE Times Asia: https://www.eetasia.com/ai-infrastructure-demand-keeps-dram-supply-tight-through-2027/
- TrendForce (5 August 2026). *DRAM supply to remain tight in 2027, prompting NVIDIA to lower HBM configurations for Rubin Ultra.* Republished by I-Connect007: https://iconnect007.com/article/151071/dram-supply-to-remain-tight-in-2027-prompting-nvidia-to-lower-hbm-configurations-for-rubin-ultra/151068/design
- Mann, T. (3 December 2025). *Micron ditches consumer memory brand Crucial to chase AI riches.* The Register, with Micron's statement: https://www.theregister.com/2025/12/03/micron_cuts_crucial/

*The link between accelerators and memory:*
- James, L. (25 August 2026). *Micron says the silicon gap between HBM and DDR5 is widening with every generation.* Tom's Hardware, reporting Micron at Hot Chips 2026: https://www.tomshardware.com/tech-industry/semiconductors/micron-says-the-silicon-gap-between-hbm-and-ddr5-is-widening-with-every-generation
- TrendForce News (29 September 2026). *Samsung sees HBM taking nearly 30% of industry DRAM capacity in 2027, up from 20% currently.* Citing Reuters: https://www.trendforce.com/news/2026/09/29/news-samsung-sees-hbm-taking-nearly-30-of-industry-dram-capacity-in-2027-up-from-20-currently/
- TrendForce News (23 March 2026). *While DDR5 margins reportedly surpass HBM, what's next for memory giants?* Citing Micron's earnings call and Korean press: https://www.trendforce.com/news/2026/03/23/news-while-ddr5-margins-reportedly-surpass-hbm-whats-next-for-memory-giants/
- Popal, N., Reith, R., Janukowicz, J., et al. (26 February 2026). *Higher ASPs, lower unit volumes: How the memory crisis is reshaping the PC and smartphone outlook.* IDC: https://www.idc.com/resource-center/blog/higher-asps-lower-unit-volumes-how-the-memory-crisis-is-reshaping-the-pc-and-smartphone-outlook
- Johnson, O. (27 February 2026). *PCs and phones to get more boring and expensive in 2026 thanks to memory drought.* The Register: https://www.theregister.com/2026/02/27/memory_drought_pcs_phones_suck/
- James, L. (23 February 2026). *Hetzner to raise prices by up to 37 percent from April 1.* Tom's Hardware: https://www.tomshardware.com/tech-industry/hetzner-to-raise-prices-by-up-to-37-percent-from-april-1
- Sharwood, S. (11 August 2026). *OVH Cloud warns of 87% price hikes to help it cover RAMpocalypse costs.* The Register: https://theregister.com/off-prem/2026/08/11/ovh-cloud-warns-of-87-price-hikes-to-help-it-cover-rampocalypse-costs/5285867
- Kundaliya, D. (30 June 2026). *AWS raises AI cloud compute prices again as memory shortage deepens.* Computing, with the provider's statement: https://www.computing.co.uk/news/2026/aws-increases-ai-cloud-compute-price
- TrendForce News (23 November 2026). *AI server prices reportedly rise up to 45% as Dell, HPE and others raise prices after deals.* Citing the Financial Times, unconfirmed: https://trendforce.com/news/2026/11/23/news-ai-server-prices-reportedly-rise-up-to-45-as-dell-hpe-and-others-raise-prices-after-deals
- Sharwood, S. (12 February 2026). *Cisco hikes prices to cover memory cost rises, says you don't much care.* The Register: https://www.theregister.com/2026/02/12/cisco_q2_2026/
- McEachran, R. (25 May 2026). *How enterprise storage vendors are responding to the memory crunch.* ITPro: https://www.itpro.com/hardware/how-enterprise-storage-vendors-are-responding-to-the-memory-crunch
- Robinson, D. (20 February 2026). *Hard drives already sold out for this year – AI to blame.* The Register: https://www.theregister.com/2026/02/20/ai_blamed_again_as_hard_drives_sell_out/
- Bouchaud, J. (11 May 2026). *What the DRAM chip shortage really means for OEM strategy in 2026.* Mobility Global: https://www.mobilityglobal.com/en-us/automotive-insights/blog/dram-chip-shortage-oem-strategy-2026

*Provider and lab statements behind the case page's Reported lines (rounded there, under fictional names). The invented numbers in the worked examples describe none of these companies:*
- Hans India (24 October 2026). *AWS capacity sold out for 2026, much of 2027 already booked: Andy Jassy.* Reporting an a16z podcast of 23 October 2026: https://www.thehansindia.com/tech/aws-capacity-sold-out-for-2026-much-of-2027-already-booked-andy-jassy-1135371
- Constellation Research (29 October 2026). *AWS Q3 revenue growth surges 39%, capex stings Amazon's cash flow:* https://www.constellationr.com/insights/news/aws-q3-revenue-growth-surges-39-capex-stings-amazons-cash-flow
- Amazon (3 November 2025). *AWS and OpenAI announce multi-year strategic partnership.* Provider's account: https://www.aboutamazon.com/news/aws/aws-open-ai-workloads-compute-infrastructure
- OpenAI (3 November 2025). *AWS and OpenAI partnership:* https://openai.com/index/aws-and-openai-partnership/
- BigGo Finance (7 August 2026). On a provider raising its 2026 capital budget to about $220 billion, citing memory cost (secondary): https://finance.biggo.com/news/a261e4bb-83c8-4a34-8f83-bc5906b495fa
- James, L. (1 May 2026). *Microsoft attributed $25 billion of its record AI budget to memory chip costs.* Tom's Hardware: https://www.tomshardware.com/tech-industry/big-tech/microsoft-attributed-25-billion-of-its-record-ai-budget-to-memory-chip-costs
- The Next Web (23 June 2026). *Micron and Anthropic sign a multi-year AI memory supply deal:* https://thenextweb.com/news/micron-and-anthropic-sign-a-multi-year-ai-memory-supply-deal
- James, L. (8 May 2026). *SK hynix customers offer to buy its EUV machines and fund new fab lines as memory capacity hits zero.* Tom's Hardware, citing Reuters: https://www.tomshardware.com/tech-industry/sk-hynix-customers-offer-to-buy-its-euv-machines-and-fund-new-fab-lines-as-memory-capacity-hits-zero

*Inside a company that sells cloud and builds AI (provider statements, quoted for their terms only):*
- Kantrowitz, A. (21 October 2026). *Is Google really back at the frontier? Sundar Pichai tells us.* CMSWire, from the Big Technology Podcast: https://www.cmswire.com/digital-experience/sundar-pichai-googles-frontier-imperative-compute-scarcity-dilemmas-future-ai-products-and-busin/
- Microsoft. FY26 second-quarter earnings call, 28 January 2026 (A. Hood): https://microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q2
- Alphabet Inc. Q3 2026 earnings call transcript, 28 October 2026 (S. Pichai, A. Ashkenazi, T. Kurian): https://s206.q4cdn.com/479360582/files/doc_events/2026/Oct/28/2026_Q3_Earnings_Transcript.pdf
- Spirlet, T. (2 April 2026). *OpenAI's CFO says the company is passing on opportunities because it does not have enough compute.* Business Insider, republished by AOL: https://www.aol.com/articles/openais-cfo-says-company-passing-112355988.html

*Reusing old memory:*
- James, L. (24 August 2026). *Marvell sells CXL memory recycling into the worst DRAM shortage in years.* Tom's Hardware, with vendor statements and reporting on Meta, Yole and SemiAnalysis: https://www.tomshardware.com/pc-components/dram/marvell-sells-cxl-memory-recycling-into-the-worst-dram-shortage-in-years
- Marvell (30 July 2024). *Marvell introduces breakthrough Structera CXL product line.* Vendor press release: https://www.marvell.com/company/newsroom/marvell-introduces-breakthrough-structera-cxl-product-line-to-address-server-memory-bandwidth-and-capacity-challenges-in-cloud-data-centers.html

*Planning with algorithms:*
- Newell, A., Skarlatos, D., Tang, C., et al. (2021). *RAS: Continuously optimized region-wide datacenter resource allocation.* SOSP '21: https://research.facebook.com/file/4561236690664587/RAS-Continuously-Optimized-Region-Wide-Datacenter-Resource-Allocation.pdf
- Chen, C.-L., et al. (2023). *Learning-based two-tiered online optimization of region-wide datacenter resource allocation.* [Preprint] arXiv: https://arxiv.org/abs/2306.17054
- Reidys, B., et al. (2025). *Coach: Exploiting temporal patterns for all-resource oversubscription in cloud platforms.* ASPLOS '25: https://doi.org/10.1145/3669940.3707226
- Li, B., Mellou, K., Zhang, B., Pathuri, J., & Menache, I. (2023). *Large language models for supply chain optimization.* [Preprint] arXiv: https://arxiv.org/abs/2307.03875
- Google DeepMind (14 May 2025). *AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms.* Provider blog: https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/
- Ansari, A. F., et al. (2024). *Chronos: Learning the language of time series.* Transactions on Machine Learning Research: https://arxiv.org/abs/2403.07815
- Wu, Z., et al. (2021). *DRAM failure prediction in AIOps: Empirical evaluation, challenges and opportunities.* [Preprint] arXiv: https://arxiv.org/abs/2104.15052
- Stokely, M., Winget, J., Keyes, E., Grimes, C., & Yolken, B. (2009). *Using a market economy to provision compute resources across planet-wide clusters.* IPDPS 2009: https://research.google/pubs/using-a-market-economy-to-provision-compute-resources-across-planet-wide-clusters/
- Ahmed, T., Ghosh, S., Bansal, C., et al. (2023). *Recommending root-cause and mitigation steps for cloud incidents using large language models.* ICSE 2023: https://arxiv.org/abs/2301.03797
- Chen, Y., Xie, H., Ma, M., et al. (2024). *Automatic root cause analysis via large language models for cloud incidents.* EuroSys 2024: https://arxiv.org/abs/2305.15778

*Freeing memory:*
- Li, H., et al. (2023). *Pond: CXL-based memory pooling systems for cloud platforms.* ASPLOS '23 (reference [57] in the seed paper): https://arxiv.org/abs/2203.00241
- Lagar-Cavilla, A., et al. (2019). *Software-defined far memory in warehouse-scale computers.* ASPLOS '19: https://research.google/pubs/software-defined-far-memory-in-warehouse-scale-computers/
- Weiner, J., et al. (2022). *TMO: Transparent memory offloading in datacenters.* ASPLOS '22: https://www.pdl.cmu.edu/PDL-FTP/NVM/tmo_asplos22_abs.shtml
- Linux man-pages project. *ioprio_set(2): get/set I/O scheduling class and priority.* https://man7.org/linux/man-pages/man2/ioprio_set.2.html
- Al Maruf, H., et al. (2023). *TPP: Transparent page placement for CXL-enabled tiered-memory.* ASPLOS '23: https://doi.org/10.1145/3582016.3582063
- Wang, J., et al. (2024). *Designing cloud servers for lower carbon.* ISCA '24: https://www.pdl.cmu.edu/PDL-FTP/CloudComputing/Wang_ISCA24_abs.shtml
- Kwon, W., et al. (2023). *Efficient memory management for large language model serving with PagedAttention.* SOSP '23: https://arxiv.org/abs/2309.06180
- Liu, Z., et al. (2024). *KIVI: A tuning-free asymmetric 2bit quantization for KV cache.* ICML 2024: https://proceedings.mlr.press/v235/liu24bz.html
- Frantar, E., et al. (2023). *GPTQ: Accurate post-training quantization for generative pre-trained transformers.* ICLR 2023: https://arxiv.org/abs/2210.17323

*The market, later in 2026:*
- TrendForce (25 November 2026). *Chinese CSP demand cuts slow memory revenue growth outlook for 2027.* Republished by I-Connect007: https://iconnect007.com/article/152528/chinese-csp-demand-cuts-slow-memory-revenue-growth-outlook-for-2027/152525/pcb
- Takahashi, D. (2 August 2026). *RAMageddon: Why the memory chip crisis is worse than expected, lasting to 2029 or 2030.* GamesBeat, reporting a Deloitte report: https://gamesbeat.com/ramageddon-why-the-memory-chip-crisis-is-worse-than-expected-lasting-to-2029-or-2030-deloitte/
- Micron Technology (30 September 2026). *Fiscal Q4 2026 prepared remarks.* Provider statement: https://s25.q4cdn.com/621799436/files/doc_financials/2026/q4/Q4-FY26-Prepared-Remarks.pdf
- TrendForce (27 November 2026). *Limited demand visibility and growing supply chain caution heighten risk of DRAM contract price declines in 2028.* https://trendforce.com/presscenter/news/20261127-13327.html
- TrendForce News (20 October 2026). *DRAM prices seen rising 20% QoQ in 4Q26 despite slower gains.* https://trendforce.com/news/2026/10/20/news-dram-prices-seen-rising-20-qoq-in-4q26-despite-slower-gains-ai-demand-tight-supply-support-outlook
- TrendForce (10 June 2026). *NVIDIA trims Vera CPU memory config amid LPDRAM supply constraints.* Republished by I-Connect007: https://iconnect007.com/article/150354/nvidia-trims-vera-cpu-memory-config-amid-lpdram-supply-constraints/150351/smt
- TrendForce News (9 April 2026). *From annual deals to 3–5 year LTAs.* Reports from Korean press, unconfirmed: https://www.trendforce.com/news/2026/04/09/news-from-annual-deals-to-3-5-year-ltas-samsung-and-sk-hynix-reportedly-reset-big-tech-memory-contracts/
- TrendForce News (19 January 2026). *Out with the old: memory giants map their 2025-26 exit strategy amid supply crunch.* https://www.trendforce.com/news/2026/01/19/news-out-with-the-old-memory-giants-map-their-2025-26-exit-strategy-amid-supply-crunch/
- Jo, H. (12 August 2026). *AI rewrites the rules of memory chip sales.* The Korea Herald: https://www.koreaherald.com/article/10839027
- James, L. (3 April 2026). *Memory will consume 30% of hyperscaler AI data center spending this year.* Tom's Hardware, reporting a SemiAnalysis estimate: https://www.tomshardware.com/tech-industry/memory-will-consume-30-percent-of-hyperscaler-spending-this-year
- James, L. (3 March 2026). *AI memory crunch forces DRAM market into 'hourly pricing' model, report claims.* Tom's Hardware, citing DigiTimes: https://www.tomshardware.com/pc-components/ram/memory-prices-now-shifting-hourly-as-smaller-firms-fight-over-scraps
- Johnson, O. (18 February 2026). *As memory shortage persists, vendor price quotes are not long remembered.* The Register: https://www.theregister.com/2026/02/18/memory_shortage_persists_vendor_change_terms/
- Bishop, E. (16 March 2026). *Is the AI memory shortage stifling enterprise adoption?* TechTarget: https://www.techtarget.com/searchenterpriseai/feature/Is-the-AI-memory-shortage-stifling-enterprise-adoption

*Freeing memory, more:*
- Rzadca, K., et al. (2020). *Autopilot: Workload autoscaling at Google scale.* EuroSys '20: https://research.google/pubs/autopilot-workload-autoscaling-at-google-scale/
- Zhong, Y., et al. (2024). *Managing memory tiers with CXL in virtualized environments.* OSDI '24: https://usenix.org/conference/osdi24/presentation/zhong-yuhong
- Gholkar, N., et al. (2026). *Vistara: Making CXL real: full path from ASIC design and OS support to hyperscale deployment.* ISCA 2026: https://jovans2.github.io/files/vistara_camera_ready.pdf
- Schroeder, B., Pinheiro, E., & Weber, W.-D. (2009). *DRAM errors in the wild: a large-scale field study.* SIGMETRICS '09: https://research.google/pubs/dram-errors-in-the-wild-a-large-scale-field-study/
- Yang, J., Yue, Y., & Rashmi, K. V. (2020). *A large scale analysis of hundreds of in-memory cache clusters at Twitter.* OSDI '20: https://www.usenix.org/conference/osdi20/presentation/yang
- Lenovo Press (21 August 2025). *Balanced memory configurations with 5th generation AMD EPYC processors.* Vendor document: https://lenovopress.lenovo.com/lp2283-balanced-memory-configurations-with-5th-generation-amd-epyc-processors
- vLLM Team (10 September 2026). *Tiered KV cache offloading in vLLM.* Project blog, self-reported: https://vllm.ai/blog/2026-09-10-tiered-kv-offloading

*Reusing old memory, more:*
- Patel, D., & Eliahou Ontiveros, J. (16 March 2024). *CXL is dead in the AI era.* SemiAnalysis, analyst newsletter: https://newsletter.semianalysis.com/p/cxl-is-dead-in-the-ai-era
- Killian, Z. (7 October 2026). *New Linux tech compresses memory in RAM, as RAM, for 452x speedup.* Tom's Hardware, reporting a Linux Plumbers Conference talk: https://tomshardware.com/software/linux/new-linux-tech-compresses-memory-in-ram-as-ram-for-452x-speedup-new-cram-method-offers-giant-boost-to-compressed-memory-reads

*APIs, overload and retries:*
- Amazon Web Services. *Troubleshoot Amazon EC2 instance launch issues.* Provider documentation: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html
- Amazon Web Services. *Request throttling for the Amazon EC2 API.* Provider documentation: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/throttling.html
- Google Cloud. *Troubleshoot resource availability errors.* Provider documentation: https://docs.cloud.google.com/compute/docs/troubleshooting/troubleshooting-resource-availability
- Microsoft. *Troubleshoot allocation failures when you create or resize VMs in Azure.* Provider documentation: https://learn.microsoft.com/troubleshoot/azure/virtual-machines/allocation-failure
- Anthropic. *Errors.* Claude API documentation, provider's account: https://platform.claude.com/docs/en/api/errors
- Anthropic. *Prompt caching* and *Batch processing.* Claude API documentation, provider's account: https://platform.claude.com/docs/en/build-with-claude/prompt-caching and https://platform.claude.com/docs/en/build-with-claude/batch-processing
- Amazon Web Services. *Capacity Blocks for ML*, *Spot Instance interruptions* and *Attribute-based instance type selection.* Provider documentation: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html, https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-interruptions.html and https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-mixed-instances-group-attribute-based-instance-type-selection.html
- Brooker, M. (2019). *Timeouts, retries, and backoff with jitter.* Amazon Builders' Library, provider's account: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
- Forero Cuervo, A. (2016). *Handling overload.* Chapter 21 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/handling-overload/
- Cloudflare (15 December 2025). *Cloudflare Radar 2025 year in review.* Cloudflare blog, provider's account: https://blog.cloudflare.com/radar-2025-year-in-review
- Breslau, L., Cao, P., Fan, L., Phillips, G., & Shenker, S. (1999). *Web caching and Zipf-like distributions: Evidence and implications.* IEEE INFOCOM '99: https://doi.org/10.1109/INFCOM.1999.749260
- Cloudforce One (11 August 2026). *Cloudflare DDoS threat report H1 2026.* Cloudflare blog, provider's account: https://blog.cloudflare.com/ddos-threat-report-2026-h1/
- Microsoft. *On-demand capacity reservation.* Provider documentation: https://learn.microsoft.com/azure/virtual-machines/capacity-reservation-overview
- Google Cloud. *About instance flexibility in MIGs.* Provider documentation: https://docs.cloud.google.com/compute/docs/instance-groups/about-instance-flexibility
- Fielding, R., Nottingham, M., & Reschke, J. (eds.) (2022). *HTTP semantics.* RFC 9110, section 10.2.3, on Retry-After: https://www.rfc-editor.org/rfc/rfc9110.html

*Isolation, service levels and regressions:*
- Amazon Web Services. *Reducing the scope of impact with cell-based architecture: cell design.* AWS Well-Architected, provider documentation: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-design.html
- Kubernetes. *Pod quality of service classes.* Project documentation: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/
- VMware (Broadcom). *Security considerations and disallowing inter-virtual machine transparent page sharing.* Knowledge base article 318959 (formerly 2080735), provider documentation: https://knowledge.broadcom.com/external/article?legacyId=2080735
- Jones, C., Wilkes, J., Murphy, N., & Smith, C. (2016). *Service level objectives.* Chapter 4 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/service-level-objectives/
- Yoon, D. Y., Wang, Y., Yu, M., et al. (2024). *FBDetect: Catching tiny performance regressions at hyperscale through in-production monitoring.* SOSP '24: https://tangchq74.github.io/FBDetect-SOSP24.pdf
- Tran, T., & Zetune, M. (16 April 2026). *Capacity efficiency at Meta: How unified AI agents optimize performance at hyperscale.* Engineering at Meta, provider's account: https://engineering.fb.com/2026/04/16/developer-tools/capacity-efficiency-at-meta-how-unified-ai-agents-optimize-performance-at-hyperscale/
- Treynor, B., Dahlin, M., Rau, V., & Beyer, B. (2017). *The calculus of service availability.* ACM Queue 15(2): https://queue.acm.org/detail.cfm?id=3096459
- Linux kernel documentation. *Control Group v2* and *zswap.* Project documentation: https://docs.kernel.org/admin-guide/cgroup-v2.html and https://docs.kernel.org/admin-guide/mm/zswap.html
- Tirmazi, M., Barker, A., Deng, N., et al. (2020). *Borg: the next generation.* EuroSys '20: https://research.google/pubs/borg-the-next-generation/

*Operations, security and finance:*
- Meza, J., Wu, Q., Kumar, S., & Mutlu, O. (2015). *Revisiting memory errors in large-scale production data centers.* DSN 2015: https://users.ece.cmu.edu/~omutlu/pub/memory-errors-at-facebook_dsn15.pdf
- CERT/CC (3 April 2024). *HTTP/2 CONTINUATION frames can be utilized for DoS attacks.* Vulnerability Note VU#421644: https://kb.cert.org/vuls/id/421644
- Halderman, J. A., Schoen, S. D., Heninger, N., et al. (2008). *Lest we remember: cold boot attacks on encryption keys.* USENIX Security '08: https://www.usenix.org/legacy/event/sec08/tech/full_papers/halderman/halderman_html/
- IFRS Foundation. *IAS 2 Inventories* and *IAS 37 Provisions, contingent liabilities and contingent assets.* Standard summaries: https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/ and https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/
- KPMG (28 August 2020). *Do you have an onerous contract?* Accounting firm's guide, comparing IFRS with US GAAP: https://kpmg.com/us/en/articles/2023/do-you-have-onerous-contract.html

*Leading through it:*
- U.S. Securities and Exchange Commission, Division of Corporation Finance (May 2022). *Sample letter to companies regarding disclosures pertaining to Russia's invasion of Ukraine and related supply chain issues.* Staff guidance: https://www.sec.gov/rules-regulations/staff-guidance/disclosure-guidance/sample-letter-companies-regarding-disclosures
- Vaughan-Johnston, T. I., Guyer, J. J., Lawrence, K. L., & Fabrigar, L. R. (2025). *Disclosure and identification information increase the benefits of stealing thunder.* Social Influence, 20(1), author copy: https://orca.cardiff.ac.uk/174975/1/Disclosure%20and%20identification%20information%20increase%20the%20benefits%20of%20stealing%20thunder.pdf
- Shirouzu, N. (9 March 2021). *How Toyota thrives when the chips are down.* Reuters, republished by Nippon.com: https://www.nippon.com/en/news/reu20210309KBN2B1004/
- Bezos, J. (2016). *2015 letter to shareholders.* Amazon.com, exhibit filed with the SEC: https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm
- MIT News (2 May 2014). *MIT Professor David Simchi-Levi's Risk Exposure Index (REI) used by the UN Office for Disaster Risk Reduction.* From the MIT Forum for Supply Chain Innovation; the index is built on time to recovery: https://news.mit.edu/2014/mit-professor-risk-exposure-index-used-un-disaster-risk-reduction

*Disk, flash and I/O:*
- Pan, S., et al. (2021). *Facebook's Tectonic filesystem: Efficiency from exascale.* FAST '21: https://usenix.org/conference/fast21/presentation/pan
- Heo, T., et al. (2022). *IOCost: Block IO control for containers in datacenters.* ASPLOS '22; the quoted line is from the authors' IEEE Micro Top Picks summary: https://tangchq74.github.io/IOCost_IEEE_TopPicks_23.pdf
- TrendForce (15 September 2025). *Soaring inference AI demand triggers severe nearline HDD shortages.* https://www.trendforce.com/presscenter/news/20250915-12714.html
- TrendForce News (5 May 2026). *SanDisk long-term deals gain scale.* Citing the earnings call and Korean press: https://www.trendforce.com/news/2026/05/05/news-sandisk-long-term-deals-gain-scale-over-one-third-of-fy27-bits-reportedly-locked-50-in-sight-hbf-advances/

*Flash in 2027–28:*
- TrendForce (19 November 2026). *NAND Flash prices set to decline in 2027 as Chinese CSP order cuts outweigh North American demand growth.* https://www.trendforce.com/presscenter/news/20261119-13314.html
- Kundu, K. (19 November 2026). Report that flash spot prices fell about 20% in two weeks, with no source named for that figure. TechSpot, citing a bank's study via Korean press for wafer prices, and TrendForce for the forecast: https://techspot.com/news/114630-nand-flash-prices-fell-20-last-two-weeks.html
- Mellor, C. (20 November 2026). *Flash prices start to fall.* Blocks & Files, reporting a storage vendor's price index: https://www.blocksandfiles.com/flash/2026/11/20/flash-prices-start-to-fall/5311258
- Mellor, C. (2 November 2026). *Kioxia's SSD revenues explode.* Blocks & Files: https://www.blocksandfiles.com/flash/2026/11/02/kioxias-ssd-revenues-explode/5306907
- Mellor, C. (30 October 2026). *Sandisk's flash revenue rocket accelerates some more.* Blocks & Files, with the vendor's forecast: https://www.blocksandfiles.com/flash/2026/10/30/sandisks-flash-revenue-rocket-accelerates-some-more/5306734
- Fusion Worldwide (29 October 2026). Monthly market report for October 2026. Distributor's report: https://info.fusionww.com/blog/the-greensheet-october-2026
- Shilov, A. (29 July 2026). *Seagate to start qualifying record-setting 50TB HDDs in 2027 – most drives are sold out through 2028.* Tom's Hardware: https://www.tomshardware.com/pc-components/hdds/seagate-to-start-qualifying-record-setting-50tb-hdds-in-2027-most-drives-are-sold-out-through-2028
- Jain, D. (22 July 2026). *The token-efficient path for long-context inference: KV cache offload to flash.* StorageReview, sponsored by Solidigm: https://www.storagereview.com/review/the-token-efficient-path-for-long-context-inference-kv-cache-offload-to-flash
- Beeler, B. (7 August 2026). *CoreWeave locks in Solidigm SSD supply as flash allocation becomes an AI cloud problem.* StorageReview: https://www.storagereview.com/news/coreweave-locks-in-solidigm-ssd-supply-as-flash-allocation-becomes-an-ai-cloud-problem

*The lab's seat (more on [its own page](case-kuantillion-memory-lab.md#where-this-comes-from)):*
- Mann, T. (2 November 2026). *Anthropic's compute tab could top $1T as Q3 revenue nears $17B.* The Register, reporting an amended filing: https://www.theregister.com/ai-and_ml/2026/11/02/anthropics-compute-tab-could-top-1t-as-q3-revenue-nears-17b/5307089
- Tunguz, T. (3 November 2026). *The financial engineering essential for AI in 2027.* Analyst's blog: https://tomtunguz.com/the-financial-engineering-essential-for-ai-in-2027/
- Denain, J.-S., & Wu, C. (23 March 2026). *Final training runs account for a minority of R&D compute spending.* Epoch AI: https://epoch.ai/gradient-updates/r-and-d-vs-training-compute

*Operations:*
- Ulrich, M. (2016). *Addressing cascading failures.* Chapter 22 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/addressing-cascading-failures/

*Agreements and resale:*
- James, L. (11 February 2026). *Samsung and SK hynix shorten memory contracts as pricing power shifts back to suppliers.* Tom's Hardware, citing DigiTimes: https://www.tomshardware.com/tech-industry/samsung-and-sk-hynix-shorten-memory-contracts-as-pricing-power-shifts-back-to-suppliers
- Sharwood, S. (25 June 2026). *Micron locks in historically high memory prices for five years.* The Register: https://theregister.com/systems/2026/06/25/micron-locks-in-historically-high-memory-prices-for-five-years/5261854
- Daoud, D. (22 January 2026). *Server resale values surge in AI-driven markets.* Resource Recycling, reporting Sage Sustainable Electronics' benchmarking report: https://resource-recycling.com/e-scrap/2026/01/22/server-resale-values-surge-in-ai-driven-secondary-it-markets/
- Greene, J. (6 July 2026). *Moving IT forward: Managing the server memory market challenge of 2026.* AMD, vendor blog: https://www.amd.com/en/blogs/2026/-moving-it-forward--managing-the-server-memory-market-challenge-.html
- Nasir, H. (11 May 2026). *Scammers are selling fake DDR5 with empty plastic chips relabeled to pass as legit.* Tom's Hardware: https://www.tomshardware.com/pc-components/ddr5/scammers-are-selling-fake-ddr5-with-empty-plastic-chips-relabeled-to-pass-as-legit-fake-components-mounted-to-pcbs-are-yet-another-sign-of-the-rampocalypse

*AI serving:*
- TrendForce (7 July 2026). *Why AI inference is quietly rewriting the memory market?* https://www.trendforce.com/insights/ai-inference-drives-memory-demand
- NVIDIA (16 March 2026). *Introducing NVIDIA BlueField-4-powered CMX context memory storage platform for the next frontier of AI.* Vendor blog: https://developer.nvidia.com/blog/introducing-nvidia-bluefield-4-powered-inference-context-memory-storage-platform-for-the-next-frontier-of-ai

*Earlier shortages:*
- Kunert, P. (22 July 2019). *God DRAM you! Prices to slide more than 40% in 2019 because chip makers can't forecast.* The Register, reporting Gartner: https://www.theregister.com/2019/07/22/dram_averages_price_set_to_slide_more_than_40_per_cent_2019/
- U.S. Department of Commerce (25 January 2022). *Results from semiconductor supply chain request for information.* https://www.commerce.gov/news/blog/2022/01/results-semiconductor-supply-chain-request-information
- Romero, J. J. (1 November 2012). *The lessons of Thailand's flood.* IEEE Spectrum: https://spectrum.ieee.org/computing/hardware/the-lessons-of-thailands-flood
- Nikolsko-Rzhevskyy, A., Talavera, O., & Vu, N. (2023). *The flood that caused a drought.* Economic Inquiry: https://research.birmingham.ac.uk/en/publications/the-flood-that-caused-a-drought

*Engineering out, by quarter:*
- Kubernetes. *Resize CPU and memory resources assigned to containers.* Project documentation; in-place resize stable since v1.35, December 2025: https://kubernetes.io/docs/tasks/configure-pod-container/resize-container-resources/
- The Go Authors. *A guide to the Go garbage collector.* Project documentation: https://go.dev/doc/gc-guide
- Zhou, Z., Gogte, V., Vaish, N., et al. (2024). *Characterizing a memory allocator at warehouse scale.* ASPLOS '24: https://research.google/pubs/characterizing-a-memory-allocator-at-warehouse-scale/
- Hunter, A. H., Kennelly, C., Turner, P., Gove, D., Moseley, T., & Ranganathan, P. (2021). *Beyond malloc efficiency to fleet efficiency: a hugepage-aware memory allocator.* OSDI '21: https://www.usenix.org/conference/osdi21/presentation/hunter
- OpenJDK. *JEP 519: Compact object headers.* Delivered in JDK 25; project document, updated 24 August 2025: https://openjdk.org/jeps/519
- Liu, Y., Li, H., Cheng, Y., et al. (2024). *CacheGen: KV cache compression and streaming for fast large language model serving.* [Preprint] arXiv: https://arxiv.org/abs/2310.07240
- Chen, T., Xu, B., Zhang, C., & Guestrin, C. (2016). *Training deep nets with sublinear memory cost.* [Preprint] arXiv: https://arxiv.org/abs/1604.06174
- Rajbhandari, S., Rasley, J., Ruwase, O., & He, Y. (2019). *ZeRO: Memory optimizations toward training trillion parameter models.* [Preprint] arXiv: https://arxiv.org/abs/1910.02054
- Sanh, V., Debut, L., Chaumond, J., & Wolf, T. (2019). *DistilBERT, a distilled version of BERT: smaller, faster, cheaper and lighter.* [Preprint] arXiv: https://arxiv.org/abs/1910.01108
- Berger, D. S., Kumar, K., Vuppalapati, M., et al. (April 2026). *CXL in cloud practice: practical lessons for incrementally scaling deployment.* IEEE Transactions on Computers 75: https://www.microsoft.com/en-us/research/publication/cxl-in-cloud-practice-practical-lessons-for-incrementally-scaling-deployment/
- Rangarajan, M. (6 April 2026). *A look ahead: extending server energy efficiency with LPDDR5X memory.* AMD, vendor blog: https://www.amd.com/en/blogs/2026/a-look-ahead--extending-server-energy-efficiency-with-lpddr5x-me.html
- Handy, J. (18 August 2022). *Understand the Intel Optane shutdown.* TechTarget, opinion: https://www.techtarget.com/searchstorage/opinion/Understand-the-Intel-Optane-shutdown
- Alcorn, P. (28 July 2022). *Intel kills Optane memory business, pays $559 million inventory write-off.* Tom's Hardware: https://www.tomshardware.com/news/intel-kills-optane-memory-business-for-good
- Klein, A. (9 October 2012). *Farming hard drives: how Backblaze weathered the Thailand drive crisis.* Backblaze blog, provider's account: https://www.backblaze.com/blog/backblaze_drive_farming/
- Garland, M. (28 July 2021). Report on a carmaker writing new firmware for alternative chips. Supply Chain Dive, reporting an earnings call: https://www.supplychaindive.com/news/tesla-earnings-elon-musk-semiconductor-chips-shortage/604011/
- Micron Technology (28 March 2023). *Results for the second quarter of fiscal 2023.* Provider statement, filed with the SEC: https://www.sec.gov/Archives/edgar/data/723125/000072312523000018/a2023q2ex991-pressrelease.htm
- IT Brief (12 March 2026). *Valkey's lean memory tactics amid global DRAM crunch.* Interview with maintainers at a vendor: https://itbrief.news/story/valkey-s-lean-memory-tactics-amid-global-dram-crunch

*Pools:*
- Kueue. *Cluster Queue.* Kubernetes project documentation: https://kueue.sigs.k8s.io/docs/concepts/cluster_queue/
- Apache Hadoop. *Hadoop: Capacity Scheduler.* Project documentation: https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html
- Ambati, P., Goiri, Í., Frujeri, F., et al. (2020). *Providing SLOs for resource-harvesting VMs in cloud platforms.* OSDI '20: https://www.usenix.org/conference/osdi20/presentation/ambati
- Tang, C., Yu, K., Veeraraghavan, K., et al. (2020). *Twine: A unified cluster management system for shared infrastructure.* OSDI '20: https://www.usenix.org/conference/osdi20/presentation/tang
- Verma, A., Pedrosa, L., Korupolu, M., Oppenheimer, D., Tune, E., & Wilkes, J. (2015). *Large-scale cluster management at Google with Borg.* EuroSys '15 (reference [17] in the seed paper): https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/

*Degrading on purpose:*
- Meza, J., et al. (2023). *Defcon: Preventing overload with graceful feature degradation.* OSDI '23: https://www.usenix.org/conference/osdi23/presentation/meza
- Mendiratta, A., Wang, K., Lynch, J., Fernandez-Ivern, J., & Fedorka, B. (25 June 2024). *Enhancing Netflix reliability with service-level prioritized load shedding.* Netflix Technology Blog, provider's account: https://netflixtechblog.com/enhancing-netflix-reliability-with-service-level-prioritized-load-shedding-e735e6ce8f7d
- Yanacek, D. (2019). *Using load shedding to avoid overload.* Amazon Builders' Library, provider's account: https://builder.aws.com/content/3Eun1EEyX6p2e3VYNyRLSJzLuMV/using-load-shedding-to-avoid-overload
- Kubernetes. *Node-pressure eviction.* Project documentation: https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/

*Running it as a program:*
- Schaevitz, S. (6 August 2020). *Three months, 30x demand: How we scaled Google Meet during COVID-19.* Google Workspace blog, provider's account: https://workspace.google.com/blog/productivity-collaboration/keeping-google-meet-ahead-of-usage-demand-during-covid-19
- Ross, D. W., & Shaltry, P. E. (2006). *The new PMI standard for program management.* PMI Global Congress 2006, EMEA: https://www.pmi.org/learning/library/new-pmi-standard-pm-8179
- U.S. Government Accountability Office (22 December 2015). *Schedule assessment guide: Best practices for project schedules.* GAO-16-89G: https://www.gao.gov/products/gao-16-89g
- Rogers, P., & Blenko, M. W. (January 2006). *Who has the D? How clear decision roles enhance organizational performance.* Harvard Business Review, consultants' article, cited for its question only: https://hbr.org/2006/01/who-has-the-d-how-clear-decision-roles-enhance-organizational-performance
- Keil, M., Smith, H. J., Iacovou, C. L., & Thompson, R. L. (2014). *The pitfalls of project status reporting.* MIT Sloan Management Review: https://sloanreview.mit.edu/article/the-pitfalls-of-project-status-reporting/
- Cruz, A., & Bhambhani, A. (2016). *The evolving SRE engagement model.* Chapter 32 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/evolving-sre-engagement-model/
- Singh, R., & Kirsch, S., with Rau, V. (2016). *Reliable product launches at scale.* Chapter 27 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/reliable-product-launches/

*The capacity planning chapter:*
- Gordon, A., Kirby, C., Hixson, D., Ephemera, D., Szczerba, F., McCarthy, J., Poskaitis, K., Soda, N., Whitaker, R., Schaevitz, S., Ventuleth, S., Yan, S., Melo, T., & Voß, T., with Quinito, C. (2026). *Capacity planning.* Chapter 15 in Beyer, B., Jones, C., Leng, C., Huska, D., Petoff, J., & Murphy, N. R. (eds.), Site Reliability Engineering, 2nd ed. O'Reilly Media. ISBN 9798341607675 (reference [7] in the seed paper): https://www.oreilly.com/library/view/site-reliability-engineering/9798341607675/ch15.html
- *How this page uses the chapter.* Short quotations from it appear throughout this page, each in quotation marks and credited to the chapter where it is used. They are quoted for commentary, comparison and teaching. The chapter's two case studies (Google Meet during COVID-19, and scaling for the AI age) are summarized and quoted in part, never reproduced. Copyright in the chapter stays with its holders; read it in full at the link above. Its authors, editors and publisher did not review or endorse this page, and any error in applying their work is this page's own.

*Cited by the capacity planning chapter, and credited here through it:*
- Weinman, J. (2012). *Cloudonomics: The business value of cloud computing.* Wiley. The chapter points to its chapter 15 for the peak of sums.
- Mace, J. *Generic mitigations: A philosophy of duct-tape outage resolution.* O'Reilly: https://www.oreilly.com/content/generic-mitigations/
- van der Vaart, L. (9 September 2022). *Managing capacity, quota, and stockouts in the cloud: Concepts and tips.* Google Cloud, provider's account.
- Yadav, P. (27 May 2025). *How to fix cloud provider resource stockout while creating a cluster in Azure Databricks.* Microsoft Learn, provider's account.

*Classics this page leans on:*
- Little, J. D. C. (1961). *A proof for the queuing formula: L = λW.* Operations Research 9(3):383–387: https://ideas.repec.org/a/inm/oropre/v9y1961i3p383-387.html
- Winters, P. R. (1960). *Forecasting sales by exponentially weighted moving averages.* Management Science 6(3):324–342: https://ideas.repec.org/a/inm/ormnsc/v6y1960i3p324-342.html
- Holt, C. C. (1957). *Forecasting seasonals and trends by exponentially weighted moving averages.* Office of Naval Research memorandum, reprinted in International Journal of Forecasting 20(1):5–10, 2004: https://econpapers.repec.org/RePEc:eee:intfor:v:20:y:2004:i:1:p:5-10
- Box, G. E. P., & Jenkins, G. M. (1970). *Time series analysis: forecasting and control.* Holden-Day. Taught in Hyndman and Athanasopoulos (reference [56] in the seed paper): https://otexts.com/fpp3/arima.html
- Dean, J., & Barroso, L. A. (2013). *The tail at scale.* Communications of the ACM 56(2): https://research.google/pubs/pub40801/
- Klein, C., Maggio, M., Årzén, K.-E., & Hernández-Rodriguez, F. (2014). *Brownout: building more robust cloud applications.* ICSE 2014: https://lup.lub.lu.se/search/publication/4163b4d5-60e1-4dea-8716-7aefc992b895
- Alvidrez, M., with Roth, M. (2016). *Embracing risk.* Chapter 3 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/embracing-risk/
- Lunney, J., & Lueder, S. (2016). *Postmortem culture: learning from failure.* Chapter 15 in Beyer, B., et al. (eds.), Site Reliability Engineering. O'Reilly: https://sre.google/sre-book/postmortem-culture/

*Markets, games and allocation rules:*
- Cachon, G. P., & Lariviere, M. A. (1999). *Capacity allocation using past sales: when to turn-and-earn.* Management Science 45(5):685–703: https://ideas.repec.org/a/inm/ormnsc/v45y1999i5p685-703.html
- Weitzman, M. L. (1977). *Is the price system or rationing more effective in getting a commodity to those who need it most?* Bell Journal of Economics 8(2):517–524: https://ideas.repec.org/a/rje/bellje/v8y1977iautumnp517-524.html
- Weitzman, M. L. (1980). *The "ratchet principle" and performance incentives.* Bell Journal of Economics 11(1):302–308: https://ideas.repec.org/a/rje/bellje/v11y1980ispringp302-308.html
- Axelrod, R., & Hamilton, W. D. (1981). *The evolution of cooperation.* Science 211(4489):1390–1396: https://pubmed.ncbi.nlm.nih.gov/7466396/
- Ghodsi, A., Zaharia, M., Hindman, B., Konwinski, A., Shenker, S., & Stoica, I. (2011). *Dominant resource fairness: fair allocation of multiple resource types.* NSDI '11; technical report: https://www2.eecs.berkeley.edu/Pubs/TechRpts/2011/EECS-2011-18.pdf
- Shneidman, J., Ng, C., Parkes, D. C., AuYoung, A., Snoeren, A. C., Vahdat, A., & Chun, B. (2005). *Why markets could (but don't currently) solve resource allocation problems in systems.* HotOS X: https://www.usenix.org/legacy/events/hotos05/final_papers/full_papers/shneidman/shneidman_html/index.html
- Sterman, J. D., & Dogan, G. (2015). *"I'm not hoarding, I'm just stocking up before the hoarders get here": behavioral causes of phantom ordering in supply chains.* Journal of Operations Management 39–40:6–22: https://doi.org/10.1016/j.jom.2015.07.002
- TrendForce News (30 January 2026). Report that three memory makers ask buyers to disclose end customers and order volumes. Citing Nikkei Asia: https://www.trendforce.com/news/2026/01/30/news-samsung-sk-hynix-and-micron-reportedly-rein-in-orders-to-curb-hoarding-as-supply-tightness-persists/
- Laird, J. (2 December 2025). *Memory crisis and sky-high DRAM prices could run past 2028 as Samsung and SK Hynix opt to 'minimize the risk of oversupply'.* PC Gamer, reporting Samsung's investor call: https://www.pcgamer.com/hardware/memory/memory-crisis-and-sky-high-dram-prices-could-run-past-2028-as-samsung-and-sk-hynix-opt-to-minimize-the-risk-of-oversupply
- Alphabet (23 July 2024). *Second quarter 2024 earnings call.* Provider statement, quoted for its terms only: https://abc.xyz/2024-q2-earnings-call/

*People under pressure (studies from other settings):*
- Shah, A. K., Mullainathan, S., & Shafir, E. (2012). *Some consequences of having too little.* Science 338(6107):682–685: https://collaborate.princeton.edu/en/publications/some-consequences-of-having-too-little/
- Kahneman, D., Knetsch, J. L., & Thaler, R. H. (1990). *Experimental tests of the endowment effect and the Coase theorem.* Journal of Political Economy 98(6):1325–1348: https://ideas.repec.org/a/ucp/jpolec/v98y1990i6p1325-48.html
- Sterman and Dogan (2015), listed above under markets, games and allocation rules. The authors' page: https://mitmgmtfaculty.mit.edu/jsterman/imnothoarding/
- Staw, B. M., Sandelands, L. E., & Dutton, J. E. (1981). *Threat rigidity effects in organizational behavior: a multilevel analysis.* Administrative Science Quarterly 26(4):501–524: https://doi.org/10.2307/2392337
- Balliet, D. (2010). *Communication and cooperation in social dilemmas: a meta-analytic review.* Journal of Conflict Resolution 54(1):39–57: https://ideas.repec.org/a/sae/jocore/v54y2010i1p39-57.html
- Kim, W. C., & Mauborgne, R. (1997; reprinted January 2003). *Fair process: managing in the knowledge economy.* Harvard Business Review: https://hbr.org/2003/01/fair-process-managing-in-the-knowledge-economy
- Edmondson, A. (1999). *Psychological safety and learning behavior in work teams.* Administrative Science Quarterly 44(2):350–383: https://doi.org/10.2307/2666999
- Daniels, N. (2000). *Accountability for reasonableness.* BMJ 321(7272):1300–1301: https://www.bmj.com/content/321/7272/1300
- Daniels, N., & Sabin, J. E. (2008). *Accountability for reasonableness: an update.* BMJ 337:a1850: https://www.bmj.com/content/337/bmj.a1850
- Rosen, S., & Tesser, A. (1970). *On reluctance to communicate undesirable information: the MUM effect.* Sociometry 33(3):253–263: https://doi.org/10.2307/2786156

Their application to capacity planning is argued, not measured.
