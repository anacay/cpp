---
title: Buying accelerator capacity
seoTitle: GPU reservations, on-demand or spot: buying AI capacity
short: How to choose between owned, reserved, on-demand and spot accelerators, or between token tiers: the difference between quota, discount and reservation, and who gets capacity when it's short.
description: How to buy GPU and AI accelerator capacity: owned, reserved, on-demand or spot; token tiers; why a discount isn't capacity; and who gets it when short.
kind: across
order: 21.6
cadence: annual, quarterly, monthly
altitude: envelope, region, portfolio, launch
levels: practicing, leading, capital, supply
seed: 4, 6.1, 6.2, 6.6, 6.7, 11, 12, 13
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public sources. Provider documents are cited only for their terms, never as a recommendation. Discussion: [#45, planning accelerators](https://github.com/anacay/cpp/discussions/45). How to size the capacity is on [GPU and accelerator capacity planning](accelerators.md).*

Buying accelerator capacity means choosing, for each workload, between owned clusters, reservations, on-demand, and spot or preemptible capacity, or between a model provider's token tiers. Put each workload in the cheapest lane that still meets its value and urgency. Check what each contract actually buys: a quota, a discount or a reservation. Then treat each purchase, and each renewal, as a commit point with a date and an owner.

## The lanes

Accelerators are bought on different clocks, at different prices. The four lanes below are this guide's grouping [argued]:

- **Owned or colocated clusters:** the longest lead time, and the most risk if demand moves. The unit cost is low only if the cluster stays busy.
- **Reservations:** capacity held for a period, sometimes with a start date weeks ahead and a minimum commitment. A long term can outlast the hardware generation it buys.
- **On-demand:** paid as used, when it's available. In a short market it may not be.
- **Spot, preemptible, batch or flexible:** cheaper, can be taken back, and suits work that can wait or restart.

The rule: put each workload in the cheapest lane that still meets its value and urgency [argued]. Persistent demand wants capacity you hold; transient demand wants capacity you can return (Section 6.6). A common mapping:

| Workload | Usual lane | Why |
|---|---|---|
| Steady inference baseline | Owned or reserved | It is the lasting step, and it runs every hour. |
| Launch spike | On-demand, if available | It is transient. Rent it and release it. |
| A dated training run | A reservation with a start date | The run needs its accelerators together, on a date. |
| Batch work and training that can restart | Spot, preemptible or flexible | It can wait, and it can be taken back. |

Each lane has its own commit point: the last date you can buy it and still have it in time ([commit points](concept-commit-points.md)).

## Quota, discount and reservation are three different things

Three words get confused. A **quota** is permission to ask. A **commitment discount** is a price. Only a **reservation** holds capacity, and only for its dates.

The cloud providers say so in their own documentation:

- Microsoft: Reserved Instances "provide a billing discount only and don't guarantee capacity". For model throughput: "Purchasing a reservation doesn't reserve capacity on the service," and "Unused quota doesn't guarantee that capacity is available".
- Amazon Web Services lists Savings Plans as "No capacity reserved" and Capacity Reservations as "No billing discount".
- Google Cloud: "commitments don't reserve zonal capacity for your committed resources."
- The FinOps Foundation: "commitment discounts are not resources."

A few products are both. Amazon Web Services says "A zonal Reserved Instance reserves capacity in the specified Availability Zone," while "A regional Reserved Instance does *not* reserve capacity."

So ask of every contract which of the three it buys. A committed-spend deal can lower the rate and still leave the team without machines (Section 12).

## Before you sign: qualify the capacity

A contract's headline count of chips is rarely what binds. Before signing for a block of capacity, owned, reserved or rented, check it against the plan. The checklist is this guide's [argued]; each line points to its basis.

1. **Shape:** the chip model, its interconnect domain and the machine around it ([topology is a shape](accelerators.md#topology-is-a-shape)). A count of chips is not a shape.
2. **Place:** the region and site, and whether the network reaches the data and the users (Section 6.1).
3. **Time:** the start date against your need date, and the cancel window against your commit point (Section 6.2).
4. **Supporting resources:** CPU, memory, local storage, the storage tier and network egress the work needs. In one operator's fleet, idle chips "can remain unutilizable because free resources are split across the wrong nodes, lack matching CPU capacity, violate network-locality requirements", among other causes (Li et al., OSDI 2026).
5. **What it buys:** a quota, a discount or a reservation (above).
6. **Firmness:** which stage the supply has reached (planned, contracted, under construction, delivered or live), and who owns the gap if it slips (Section 6.7).
7. **Terms that outlive the need:** minimum commitments, take-or-pay floors, ramps and renewal dates. Each renewal is a commit point (Section 12).
8. **Acceptance:** the tests the capacity must pass after delivery, before it counts as live ([from delivered to live](concept-supply-layers-and-lead-times.md#from-delivered-to-live)).

Answer each line in writing, with an owner. A line nobody can answer is a named gap, not a detail to settle after signing. If you are the one selling the capacity, the same questions turn around: see [planning capacity you sell](selling-capacity.md).

## Short reservations have hard edges

Even a reservation has a lead time and terms. Public examples, read in December 2026:

- One provider takes future-dated reservations "between 5 and 120 days in advance" and may decline them [109].
- One provider sells blocks of accelerators that can start "up to eight weeks in the future"; "Capacity Block cancellations aren't allowed".
- One provider sells calendar reservations of "a minimum of 1 day and a maximum of 90 days", created only "If approved", and "You can't modify a future reservation request."

Read the terms as a commit point. Once a reservation's cancel window closes, the forecast behind it is a liability (Section 6.2). Some reservations can't be cancelled at all.

## Teams that buy tokens, not chips

A team that calls a hosted model, not its own accelerators, has the same lanes one level up. Model providers now sell several tiers:

- **Priority:** a premium, for work that must not queue. One provider prices it "75-100% more than Standard".
- **Standard:** the usual per-token price.
- **A flexible tier:** cheaper, and it waits its turn. One provider's flexible tier "offers a 50% cost reduction" and "may be preempted or evicted".
- **Batch:** returned later, "Up to 24 hours" at one provider.
- **Reserved throughput:** a fixed amount held for a term. One provider lets customers "reserve capacity for 1 month or 3 month duration".

Map each workload to a tier the same way: what can wait, what can be shed, and what must not queue. The planning doesn't change: a declared baseline, a commit point for the reserved part, and a named lane for the spike. A budget cap on an agent fleet is part of the same plan ([some demand is a policy](accelerators.md#some-demand-is-a-policy-not-a-forecast)).

## Prices don't only fall

Don't assume last year's chip gets cheaper. Through 2026, rent on older accelerators rose. One index of one-year rental contracts for a 2022-generation accelerator went from $1.70 to $2.35 an hour between October 2025 and March 2026 (SemiAnalysis, April 2026). Indexes differ by term and by kind of provider, so compare like with like.

A renewal is a new purchase at the market price. Put every renewal date in the plan as a commit point, with an owner.

## Rented supply slips too

A supplier's delivery date is a declaration too. In October 2026, one of the largest buyers told investors that "some third-party capacity deliveries we expected in Q1 were delayed" (Microsoft, October 2026). Give every reserved or contracted block a stage, using the seed paper's firmness stages: planned, contracted, under construction, delivered, live. Name an owner for the gap if it is late. This is firmness applied to rented supply (Section 6.7).

## Own or rent

Whether owning beats renting depends on numbers this practice already asks for [argued]:

- **Goodput:** measured, not assumed. An owned cluster is cheap per hour only if the hours are productive ([a busy chip isn't a productive one](accelerators.md#a-busy-chip-isnt-a-productive-one)).
- **The term against the generation:** whether a commitment outlasts the hardware it buys.
- **The lead time of the owned lane:** power, buildings and cluster orders, from the slowest layer down.
- **The useful life you assume:** it swings the answer. In one public cost breakdown of a one-gigawatt site, a three-year server life puts the annual cost near $12 billion and a seven-year life near $7 billion (Epoch AI, May 2026).

No break-even figure is given here. Every public one found so far comes from a seller.

## Power has lanes too

Power can be bought on more than one clock. A firm grid connection is the slow lane. A connection that accepts being cut back at peak can come sooner. One operator has written 1 gigawatt of demand response into its utility contracts. It can "limit or shift a portion of machine learning" work at peak times (Google, March 2026).

The limits are real. One 2026 study finds that "Most regions require curtailment deeper than 90% in at least one hour" (Johnson et al., November 2026, preprint). So flexible power is a lane only for work that can stop. Training and batch work can; interactive serving can't. What density does to the buildings themselves is in the working note [buildings at AI density](note-buildings-at-ai-density.md).

## Who gets scarce accelerators

When accelerators are short, someone decides between teams, and between internal and external demand. Some operators now state their order in public. Alphabet's chief executive puts frontier research first: "that's non-negotiable". He adds that "Our cloud business is at any given moment in time forgoing short-term revenues" (October 2026). Microsoft's chief financial officer calls its cloud guidance "an allocated capacity guide". Its own usage comes first, then research, then cloud customers (January 2026).

None publishes the mechanism: who decides, on what data, and how often (Section 13). The one published mechanism, a quota marketplace with dynamic prices, covers internal teams only [18]. Write your rule down, with the cost of the order stated, while nobody is waiting [argued]. The shadow price, what one more unit of the scarce resource is worth, is the price for this decision ([three prices](concept-three-prices.md)). The same trade-off with memory, when cloud customers and the company's own AI compete for it, is worked through in [Case 4, Kuantillion Cloud in a memory shortage](case-kuantillion-memory-practice.md#inside-kuantillion-cloud-customers-and-ai-competing-for-the-same-memory).

## Where we're unsure

1. **What is a fair price for a lane you hold but don't use,** when a quota, a reservation and an owned cluster all look idle on the same report?
2. **Is a published rental index a usable planning price?** Indexes disagree by term and by kind of provider.
3. **Which workloads can honestly sign up for flexible power,** and how much notice do they need?
4. **How long should a reservation be,** when the next hardware generation is a year away?

## Where this comes from

Seed paper: Section 4 (three prices), Section 6.1 (shape, place and time), Section 6.2 (lead times and contracts), Section 6.6 (timing, size and persistence), Section 6.7 (firmness), Section 11 (what changes in the AI era), Section 12 (mid-sized companies) and Section 13 (what is unknown). References cited by number are in the paper's references. The lanes, the mapping table, the checklist, the own-or-rent list and the allocation advice are this guide's [argued]. Provider documents are quoted for their terms only. The sources below are new to this page and were checked in December 2026.

**Sources.**

- Amazon Web Services. "Capacity Blocks for ML." Amazon EC2 User Guide: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html
- Amazon Web Services. "Reserve compute capacity with EC2 On-Demand Capacity Reservations." Amazon EC2 User Guide: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
- Amazon Web Services. "Regional and zonal Reserved Instances (scope)." Amazon EC2 User Guide: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html
- Amazon Web Services. "Amazon Bedrock service tiers": https://aws.amazon.com/bedrock/service-tiers/
- FinOps Foundation. "Rate Optimization" capability, FinOps Framework: https://www.finops.org/framework/capabilities/rate-optimization/
- Terrell, M. Google blog post on 1 GW of data center demand response, 19 March 2026: https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/demand-response-data-center-milestone/
- Google AI for Developers. Gemini API documentation on flexible inference tiers: https://ai.google.dev/gemini-api/docs/flex-inference
- Google Cloud. "Combine reservations with committed use discounts," Compute Engine documentation: https://docs.cloud.google.com/compute/docs/instances/reservations-with-commitments
- Google Cloud. "Request a future reservation in calendar mode," Cloud TPU documentation: https://docs.cloud.google.com/tpu/docs/calendar-mode-reservation
- Johnson, N., Blanford, G., & Bistline, J. E. T. "Siting and Curtailment Depth Limit the Grid Headroom Available to New Large Loads." arXiv:2611.00462, 3 November 2026 [Preprint]: https://arxiv.org/abs/2611.00462
- Li, S., Yang, L., Yu, H., et al. "Heterogeneity at Hyperscale: Characterization and Scheduling of Large Production AI Clusters at Alibaba." Proc. OSDI '26, July 2026: https://www.usenix.org/conference/osdi26/presentation/li-suyi
- Kantrowitz, A. Interview with Sundar Pichai, reported by CMSWire, 21 October 2026: https://www.cmswire.com/digital-experience/sundar-pichai-googles-frontier-imperative-compute-scarcity-dilemmas-future-ai-products-and-busin/
- Michael, A., & Cottier, B. "Servers account for 60% of the total cost of ownership of a one-gigawatt AI data center." Epoch AI, 14 May 2026: https://epoch.ai/data-insights/ai-datacenter-cost-breakdown
- Microsoft. FY26 second-quarter earnings call, 28 January 2026 (A. Hood): https://microsoft.com/en-us/investor/events/fy-2026/earnings-fy-2026-q2
- Microsoft. FY27 first-quarter earnings call, 28 October 2026 (A. Hood): https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1
- Microsoft Learn. "On-demand capacity reservation," Azure Virtual Machines documentation: https://learn.microsoft.com/en-us/azure/virtual-machines/capacity-reservation-overview
- Microsoft Learn. "Provisioned throughput billing," Azure documentation: https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing
- Nishball, D., Nanos, J., Cheang, K. W., et al. "The Great GPU Shortage – Rental Capacity." SemiAnalysis, 2 April 2026: https://newsletter.semianalysis.com/p/the-great-gpu-shortage-rental-capacity
