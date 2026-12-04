---
title: GPU and accelerator capacity planning
seoTitle: GPU capacity planning for AI: units, sizing and goodput
short: How to plan capacity when the scarce resource is GPUs or other AI accelerators. What stays the same, what changes, a worked example and what to do first.
description: How to plan GPU and AI accelerator capacity: pick the unit, split training from inference, size tokens per second, plan the cache and measure goodput.
kind: across
order: 21.5
cadence: all
altitude: all
levels: all
seed: 4, 5.2, 5.4, 6.1, 6.2, 6.4, 6.5, 6.6, 6.7, 11, 13
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public sources. Every example is invented and labeled. Discussion: [#45, planning accelerators](https://github.com/anacay/cpp/discussions/45). How to buy the capacity is on its own page: [buying accelerator capacity](buying-accelerators.md).*

GPU capacity planning matches demand for AI accelerators with supply that has lead times, minimum commitments and allocation queues. It uses a different unit for each part of the plan: megawatts for sites, accelerator-hours for training, and tokens per second at a latency target for inference. It plans cache memory as well as compute. It measures goodput, the useful progress a chip makes, not how busy the chip looks. And it treats topology as a shape.

## Why GPU capacity feels different

Cloud capacity used to feel elastic: ask for more and it appears. Accelerators broke that habit. In one 2026 essay's words, accelerator capacity "behaves more like a supply chain than a cloud service" (O'Reilly Radar, March 2026; sources at the end).

The seed paper already says supply runs on its own clock (Section 6.2). What changed is who feels it. Teams that never had to plan now meet lead times, minimum commitments and allocation queues.

Two facts sit side by side in 2026:

- **The market is short.** One estimate has token demand growing about ten times a year, against capacity growing about 3.4 times; its authors call both "highly uncertain" (Epoch AI, May 2026). The largest operators say demand still runs ahead of supply. Microsoft's chief financial officer, October 2026: "Customer demand continues to exceed available supply." For them, by their own account, the binding constraint has moved toward power [72, 90, 100].
- **Much of what teams already have sits idle.** One operator measured 155,410 GPUs over six months. High-priority work claimed 68% of them. Lending the idle part to work that can be interrupted raised that to 93%. Even so, online inference ran at a median of 6% of each chip's compute (Li et al., OSDI 2026). Surveys of smaller companies point the same way: 79% of 218 readers who reported a figure said their GPUs are busy half the time or less (VentureBeat Pulse, October 2026; a self-selected sample).

Both are true at once. Scarcity in the market and idle chips at the team are the same gap seen from two ends: capacity approved or bought that never became useful work. Planning carries that gap on a ledger, and each step in it has its own owner (Section 6.1, [approval and allocation](concept-approval-and-allocation.md)).

Two cautions on the idle numbers. *Claimed* and *busy* are different meters, so say which one you mean. And some idle capacity is deliberate: teams hold what they fear they can't get back. That is a buffer nobody declared ([buffers and reserves](concept-buffers-and-reserves.md)).

## What stays the same for accelerators

The structure holds. The units change.

- **A coefficient is still an agreement.** Accelerator-seconds per thousand tokens, or per training step, is a coefficient like any other. It needs an owner and versions. It drifts when the model, the hardware or the latency target changes ([the coefficient](concept-the-coefficient.md)).
- **Launches are still declarations.** A new model, a new agent feature or a training run starts with no history. It firms up in stages: intent, dated, configured ([demand and declarations](concept-demand-and-declarations.md)).
- **Each supply layer still has a commit point.** Power, buildings, cluster orders, reservations and setup each have their own lead time. The plan walks them from the slowest down ([commit points](concept-commit-points.md)).
- **One number still can't serve three prices.** Who pays, whether to build, and who gets scarce capacity now each need their own price. The three differ most when the resource is scarce ([three prices](concept-three-prices.md)).

## What changes for accelerators

### Pick the unit of measure for each part of the plan

Accelerator plans often go wrong by counting the wrong thing. Use a different unit of measure for each part of the plan ([the map](the-map.md)):

| Part of the plan | Plan in | Why |
|---|---|---|
| Sites and regions | Megawatts | For the largest operators, by their own account, the binding constraint has moved toward power [72, 90, 100]. See [buildings at AI density](note-buildings-at-ai-density.md). |
| Training | Accelerator-hours, placed as one block | A run needs its accelerators together, in one interconnect domain: the set of chips linked by the fastest network [18]. |
| Inference | Tokens per second at a latency target, plus the cache memory held | Throughput only counts if it meets the latency users accept: the time to the first token, and the time between tokens. |
| One service | Goodput: the useful progress the chips make | A busy chip isn't always a productive one [105]. |

Say which one you mean. "We need 500 GPUs" hides the chip generation, the topology, the power, and whether the number is peak or average.

**Megawatts need a power policy before they become a count.** One operator runs each accelerator at 80% of its rated power. In its 150 MW site, that fits about 86,000 accelerators where full power would fit about 74,000, for about 11% more total throughput (Ardestani et al., 2026, preprint). So the watts per accelerator is a coefficient too, with versions. Say also which megawatts: contracted, provisioned or drawn (Section 11).

### Training is a step; inference is a slope with spikes

A **training run** is a step on both sides. Its block of accelerators needs power and cooling committed while the run is still an intent. That commitment is made against a hardware generation that may not ship on time (Section 11; Sections 6.5 and 6.7). Declare the run like any launch, with a date for each stage and a named owner for the gap if the hardware is late.

**Inference** grows with use, and steps up when a model or feature ships. A release is two shapes: a launch spike on top of a lasting step. Declare them separately (Section 6.6). The lasting step should be planned. The spike can sometimes be rented, but only on two conditions. The capacity has to exist when you ask: in a short market, on-demand capacity may not be there, and even a dated cloud reservation can be declined [109]. And it has to arrive in time: new serving copies of a model "take two to ten minutes to start" while the weights load (Liu and Hu, 2026, preprint).

Inference is forecast to be the larger share of compute in 2026: "roughly two-thirds", in one analyst forecast (Deloitte, November 2025). That is a forecast, not a measurement, but plans built only around training cycles will undercount it.

### The token is not a uniform driver

A request has two phases. Reading the prompt (prefill) is mostly compute. Writing the answer one token at a time (decode) holds cache memory for every token, which limits how many requests share a chip at once (Section 11). So one price per token misprices prompt-heavy, answer-heavy and long-context work. One published system serves the two phases on separate accelerators [104]. A 2026 industry study finds that this pays most for prompt-heavy traffic and larger models, and that wide use "remains limited" (Mitra et al., MLSys 2026, a vendor study). Treat any split between the phases, and its ratio, as a versioned choice.

Three things move the coefficient fastest:

- **Output length.** A reasoning model writes far more tokens per answer than a chat model. Measure it in your own traffic; published multiples vary too much to borrow.
- **Context length.** An agent re-sends a growing history on every call. A study of four production traces found that in one, a research agent, "the median context grows from about 10K to 68K tokens by the 30th call" (Arya et al., October 2026, preprint).
- **Cache hits.** A reused prompt prefix skips prefill. Across that study, "about 80% of context tokens are served from the prefix cache". In a trace of a coding assistant, the median call read 68,000 prompt tokens, 63,000 of them cached, and wrote 247 (Liu et al., July 2026, preprint).

So agent work is mostly reading, mostly cached and mostly waiting. The scarce thing becomes the accelerator memory that holds the cache between calls. In that study, the model ran for only 5.6% of the time the cache was held. And cache hits fade with idle time: in the coding trace, after ten minutes the collapse "is essentially complete". Plan cache memory as its own line, and set how long a cache is kept as a written policy.

Each of these is a product decision with a capacity cost. Treat a change in any of them as a new version of the coefficient, with an owner. "The unit economics of inference are non-stationary," as the FinOps Foundation puts it [106].

### Some demand is a policy, not a forecast

*One way to think about it [argued]:* an agent fleet's owner holds the dial: budget caps, tokens per task, retry rules. A volume forecast for that fleet is a forecast of the team's own choices. So let its declaration be the policy itself: the cap, an alert on how fast it burns, and the rule for raising it. Score the team on keeping the cap, not on forecast error. Demand that users drive stays a forecast (Section 11).

The dials show in published data. In the coding-assistant trace, about 87% of model calls were started by the agent, not by a person (Liu et al., July 2026, preprint). Each of those calls follows a rule somebody set.

### Topology is a shape

A fleet can hold enough accelerators and still be unable to place a job. Large training runs need their accelerators together, in one interconnect domain: the "geometry" failure of Section 6.4 [18]. The seed paper treats topology as a *shape* (Section 11). Approved capacity must still arrive in the right shape, in the right place, on time (Section 6.1).

The causes move. In 2023, the published cause of stranded chips at one operator was GPU sharing [103]. By 2026 the same operator reports that this cause "is now negligible, as GPU sharing is rarely used". Chips now strand on partly used machines, and over 99% of its jobs ask for one exact GPU model (Li et al., OSDI 2026). The seed paper cites the 2023 finding; this 2026 trace updates it. Measure your own causes.

### A busy chip isn't a productive one

Utilization says a chip was allocated. It doesn't say the work moved forward. Goodput is the useful progress actually made. One published measure splits it into scheduling, runtime and program goodput [105].

The seed paper gives each lost slice an owner (Section 11). Idle time belongs to the service, on its unused line. Work lost to failures and preemptions belongs to its cause: infrastructure for hardware failures, scheduling policy for preemptions, the workload for its checkpoint interval. Time below what the program could achieve belongs to the workload. Measure each one before buying more.

The failure slice is large by default and small by design. On one operator's research clusters, a job on 1,024 GPUs failed on average every 7.9 hours; a job on 8 GPUs, every 47.7 days (Kokolis et al., HPCA 2025). Another operator reports 97% effective training time on a three-month run of 9,600 GPUs, after building for failure as routine (Wan et al., 2025, preprint). Ask which one you have.

Capacity held and unused is a slice too. On one national laboratory system, 12% of four-GPU jobs never used three of their four GPUs (Cankur et al., 2026). Reclaim held capacity by a rule agreed in advance, with a right of recall, so teams don't answer by hoarding ([operating mechanisms](concept-operating-mechanisms.md)).

### A fleet is a stack of vintages

Accelerator vendors now ship a new generation about every year. So a fleet is a stack of vintages, each with its own coefficient and its own power cost per token. Accounting lives for servers run to about five or six years, and they move both ways (Section 4) [45, 46]: one cloud provider lengthened the life of its servers and network equipment "from four to five years" from 1 January 2026 (Nebius, 2026).

Economic life is not a schedule; it depends on scarcity. In 2026, older chips were re-rented at higher prices ([buying accelerator capacity](buying-accelerators.md)). One analyst firm warns of the reverse if AI revenue falls short of the spending: more than $3.5 trillion of AI infrastructure "could be exposed to impairment by the end of 2030" (Gartner, October 2026). The assumed life swings the cost of owning. In one public cost breakdown of a one-gigawatt site, a three-year server life puts the annual cost near $12 billion, and a seven-year life near $7 billion (Epoch AI, May 2026). State the life you assumed next to any own-or-rent answer, and plan a second use for each vintage.

## A worked example

*Everything below is invented to show the shape. It is a new example, separate from the seed paper's running case; no numbers carry over.*

**The declaration.** A product adds an assistant feature. At its target, the assistant has 1,000,000 daily users making 5 requests each: 5,000,000 requests a day. Daily users are not concurrent users. What sizes the fleet is the peak rate of requests and how long each one runs. The busiest hour carries 12% of the day: 600,000 requests an hour, or about 167 per second. Each request reads 2,000 tokens and writes 400.

**The load at peak.**
- Prefill: 167 × 2,000 ≈ 333,000 tokens per second.
- Decode: 167 × 400 ≈ 66,700 tokens per second.

**The coefficient.** Load tests at the agreed latency target show one accelerator handles 25,000 prefill tokens per second, or 2,500 decode tokens per second. As coefficients, that is 0.04 accelerator-seconds per thousand prefill tokens, and 0.4 per thousand decode tokens. The load tests must run at the tail of the latency target, on the real mix of short and long requests. Dividing average load by average throughput gives a floor, not a size: queueing can "turn ugly under heavy-tailed workloads" (Chen et al., 2026, preprint).
- Prefill pool: 333,000 ÷ 25,000 ≈ 13.3, so 14 accelerators.
- Decode pool: 66,700 ÷ 2,500 ≈ 26.7, so 27 accelerators.
- Total: 41 busy accelerators at peak, about 0.25 per peak request per second.

The split of 14 to 27 is a snapshot. It moves when the mix of prompt and answer moves.

**Two shapes.** Launch week is expected to run 1.5 times the steady peak: about 250 requests per second. That needs 20 prefill and 40 decode accelerators: 60 in all, 19 more than the steady peak. The lasting step goes to a reserved baseline, ordered at its commit point. That baseline is 41 plus named buffers: redundancy for a failed machine in each pool, queueing headroom so the latency target holds at peak, and a buffer for forecast error. Each is sized and owned on its own ([buffers and reserves](concept-buffers-and-reserves.md)). The launch spike of 19 is rented on demand, if the market has it, and released after launch.

**The cache.** Suppose 60% of prompt tokens are a reused prefix that hits the cache. Prefill load falls to about 133,000 tokens per second, and the prefill pool from 14 accelerators to 6. If a product change breaks the shared prefix, the 8 come back. The hit rate belongs in the coefficient's version record.

**The drift.** Six months later, the team switches to a reasoning model that writes four times as many tokens. Decode load becomes about 266,700 tokens per second, and the decode pool becomes 107 accelerators. Without the cache, the total goes from 41 to 121. Nothing about the users changed. The coefficient did. Without an owner and a version, this arrives as a bill nobody planned, in a market with no spare chips.

**In short, in this invented case:** 1,000,000 daily users make about 167 requests per second at peak, which needs 41 busy accelerators. A model that writes four times as many tokens needs 121, with the same users.

## What to do first

This order is judgment, not a measured ranking [argued].

1. **Name the unit of measure for each part:** megawatts with a power policy, accelerator-hours, and tokens per second at a latency target.
2. **Measure goodput, not utilization,** and give each lost slice an owner [105]. Keep *claimed* and *busy* as separate meters.
3. **Split what behaves differently:** training and inference; prompt and answer; guaranteed and flexible work.
4. **Declare training runs and model launches,** with a date for each stage and an owner for the gap.
5. **Plan cache memory as its own line,** with a written rule for how long caches are kept.
6. **Put each workload in a buying lane,** and write down why ([buying accelerator capacity](buying-accelerators.md)).
7. **Write the allocation rule before you need it.** When accelerators are short, who decides between teams, or between internal and external demand? Some operators now state their order in public; none publishes the mechanism ([buying accelerator capacity](buying-accelerators.md#who-gets-scarce-accelerators)). Agree yours while nobody is waiting.

## Where we're unsure

Open questions; the thread for all of them is [#45](https://github.com/anacay/cpp/discussions/45).

1. **Is the token the right business driver,** or should the coefficient hang on something users value, such as tasks completed or questions answered?
2. **How should reasoning effort be declared?** It can change the coefficient more than user growth does, and it is often decided late.
3. **Is the cache the real unit for agent work?** When most of a prompt is reused, capacity hangs on how long caches are kept. That trades memory against compute. Who owns that dial?
4. **What does a first accelerator cluster use as a reference class,** when the team has no history at all? The seed paper starts from the record of same-stage launches (Section 5.4), and names a first accelerator cluster as a hard case (Section 13). Public benchmarks can help, with care.
5. **How much headroom does heavy-tailed traffic need?** The public record has simulations, not measurements.
6. **What failure rate should a first cluster assume?** Public rates come from very large operators, and they differ several-fold.
7. **Does an old accelerator hold its value?** In 2026 it did, in a shortage. Nobody has shown what happens in a glut.

## Where this comes from

Seed paper: Section 4 (three prices), Section 5.2 (the coefficient), Section 5.4 (declarations), Section 6.1 (the gap after approval, and shapes), Section 6.2 (lead times), Section 6.4 (the geometry failure), Sections 6.5, 6.6 and 6.7 (two clocks, two shapes, supply steps), Section 11 (what changes in the AI era) and Section 13 (where this breaks). References cited by number are in the paper's references. The worked example is invented. The sources below are new to this page and were checked in December 2026. Preprints are marked; vendor sources are labeled.

**Sources.**

- Ali, S. D. "Why capacity planning is back." O'Reilly Radar, 2 March 2026: https://www.oreilly.com/radar/why-capacity-planning-is-back/
- Ardestani, E. K., Piga, L., Stojkovic, J., et al. "Provisioning to Runtime Optimization of a 100 MW-Scale AI Cluster." arXiv:2605.24461, version 3, 2 October 2026 [Preprint]: https://arxiv.org/abs/2605.24461
- Arya, M., Bari, A., Parayil, A., Simmhan, Y., St. Amant, R., Rühle, V., & Rajmohan, S. "Understanding KV Residency in Production-Scale Agentic LLM Workloads." arXiv:2610.22863, 19 October 2026 [Preprint]: https://arxiv.org/abs/2610.22863
- Cankur, O., Austin, B., Kulkarni, D., & Bhatele, A. "Characterizing Production GPU Workloads using System-wide Telemetry Data." 2026: https://www.cs.umd.edu/~bhatele/pubs/pdf/2026/ipdps2026c.pdf
- Chen, H., Liu, X., Liu, Y., Jiang, J., He, B., & Liu, X. "inference-fleet-sim: A Queueing-Theory-Grounded Fleet Capacity Planner for LLM Inference." arXiv:2603.16054, 17 March 2026 [Preprint]: https://arxiv.org/abs/2603.16054
- Emberson, L., & Sevilla, J. "Is a compute crunch coming?" Epoch AI, Gradient Updates, 25 May 2026: https://epoch.ai/gradient-updates/is-a-compute-crunch-coming
- Gartner. "Over $3.5 trillion of AI infrastructure spending could be exposed to impairment by the end of 2030." Press release, 14 October 2026: https://www.gartner.com/en/newsroom/press-releases/2026-10-14-gartner-says-over-us-dollars-three-and-a-half-trillion-of-artificial-intelligence-infrastructure-spending-could-be-exposed-to-impairment-by-the-end-of-2030
- Kokolis, A., Kuchnik, M., Hoffman, J., et al. "Revisiting Reliability in Large-Scale Machine Learning Research Clusters." Proc. IEEE HPCA 2025: https://arxiv.org/abs/2410.21680
- Li, S., Yang, L., Yu, H., et al. "Heterogeneity at Hyperscale: Characterization and Scheduling of Large Production AI Clusters at Alibaba." Proc. OSDI '26, July 2026, pp. 2187–2203: https://www.usenix.org/conference/osdi26/presentation/li-suyi
- Liu, B., Qiu, H., Goiri, Í., Fonseca, R., Bianchini, R., & Choukse, E. "Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale." arXiv:2608.00101, version 1, 30 July 2026 [Preprint]: https://arxiv.org/abs/2608.00101v1
- Liu, T., & Hu, X. "Decomposing Predictive Kubernetes Autoscaling for Large Language Model Serving Under Long Startup Delays." arXiv:2609.20874, 16 September 2026 [Preprint]: https://arxiv.org/abs/2609.20874
- Marshall, M. "79% of companies say their GPUs sit idle at least half the time." VentureBeat, 23 October 2026 (VB Pulse surveys, July to September 2026): https://venturebeat.com/ai/ai-bubble-update-79-of-companies-say-their-gpus-sit-idle-at-least-half-the-time-yet-most-plan-new-ai-platforms
- Michael, A., & Cottier, B. "Servers account for 60% of the total cost of ownership of a one-gigawatt AI data center." Epoch AI, 14 May 2026: https://epoch.ai/data-insights/ai-datacenter-cost-breakdown
- Microsoft. FY27 first-quarter earnings call, 28 October 2026 (A. Hood): https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1
- Mitra, T., Borkar, R., Bhatia, N., et al. "A Pragmatic Exploration of Prefill-Decode Disaggregation in Large Scale Inference." Proc. MLSys 2026, industry track (all authors at one accelerator vendor): https://proceedings.mlsys.org/paper_files/paper/2026/file/d49cee5f3a79d97d719df255689d83d7-Paper-Conference.pdf
- Nebius Group. First-quarter 2026 results, Form 6-K exhibit: https://www.sec.gov/Archives/edgar/data/1513845/000110465926064092/nbis-20260331xex99d2.htm
- Stewart, D., Kusters, J., Bhattacharjee, D., et al. "Why AI's next phase will likely demand more computational power, not less." Deloitte TMT Predictions 2026, 18 November 2025: https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/compute-power-ai.html
- Wan, B., Liu, G., Song, Z., et al. "Robust LLM Training Infrastructure at ByteDance." arXiv:2509.16293, version 4, 20 October 2025 [Preprint]: https://arxiv.org/abs/2509.16293
