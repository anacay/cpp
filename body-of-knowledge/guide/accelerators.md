---
title: GPU and accelerator capacity planning
seoTitle: GPU capacity planning: AI accelerators, tokens, power and clusters
short: How to plan capacity when the scarce resource is GPUs or other AI accelerators. What changes, what stays, a worked example and what to do first.
description: How to plan GPU and AI accelerator capacity: pick the right unit, split training from inference, treat topology as a shape, measure goodput, and buy capacity in lanes.
kind: across
order: 22
cadence: all
altitude: all
levels: all
seed: 5.1, 5.4, 6.1, 6.2, 6.4, 8.2, 8.3, 11, 13
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public sources only; every example is invented and labeled. Discussion: [#45, planning accelerators](https://github.com/anacay/cpp/discussions/45).*

## Why it feels different

Cloud capacity used to feel elastic. Ask for more and it appears. Accelerators broke that habit. "Autoscaling helps at the margins, but it can't create GPUs," as one 2026 essay put it, and accelerator capacity "behaves more like a supply chain than a cloud service" (O'Reilly Radar, March 2026; sources at the end).

None of this is new to the discipline. The seed paper's starting point is that supply runs on its own clock (Section 6.2). What changed is who feels it. Teams that never had to plan now meet lead times, minimum commitments and allocation queues.

Two facts sit side by side in 2026:

- **The market is short.** One public estimate has token demand growing about ten times a year while inference capacity grows about three and a half times (Epoch AI, May 2026, with wide ranges). The largest operators say they can't install capacity fast enough, and that power is now a binding constraint [72, 90, 101].
- **Many teams waste what they have.** In one survey of companies running AI in production, 79% said their GPUs are busy half the time or less (VentureBeat Pulse, October 2026). A study of 23,000 Kubernetes clusters put average GPU utilization at 5% (Cast AI, April 2026, reported).

Both are true at once. Scarcity at the market and waste at the team are the same gap seen from two ends: capacity that was approved or bought but never became useful work. That gap is the planner's job (Section 6.1, [approval and allocation](concept-approval-and-allocation.md)).

## What stays the same

The structure holds. The units move.

- **A coefficient is still an agreement.** Accelerator-seconds per thousand tokens, or per training step, is a coefficient like any other. It needs an owner and versions, and it drifts when the model, the hardware or the latency target changes ([the coefficient](concept-the-coefficient.md)).
- **Launches are still declarations.** A new model, a new agent feature or a training run enters with no history. It firms up in stages, from intent to dated to configured ([demand and declarations](concept-demand-and-declarations.md)).
- **Each supply layer still has a commit point.** Power, buildings, cluster orders, reservations and configuration each have their own lead time. The plan walks them from the slowest down ([commit points](concept-commit-points.md)).
- **One number still can't serve three prices.** The price that ranks asks, the price that recovers cost and the price that signals scarcity differ more when the resource is scarce ([three prices](concept-three-prices.md)).

## What moves

### Pick the unit for each layer

Accelerator plans fail most often by counting the wrong thing. Use a different unit at each altitude ([the map](the-map.md)):

| Layer | Plan in | Why |
|---|---|---|
| Envelope and region | Megawatts | For the largest operators, by their own account, power binds first [72, 90, 100]. |
| Training | Accelerator-hours, placed as one block | A run needs its accelerators together, in one interconnect domain [18, 103]. |
| Inference | Tokens per second at a latency target | Throughput only counts if it meets the time to first token and the time between tokens that users accept. |
| Unit | Goodput | A busy chip isn't always a productive one [105]. |

Say which one you mean. "We need 500 GPUs" hides the generation, the topology, the power, and whether the number is peak or average.

### Training is a step; inference is a slope with spikes

A **training run** is a step on both sides. Power and cooling are committed while the run is still an intent, and the commitment rides on a hardware generation that may slip (Section 8.2). Declare it like any launch, with a date for each stage and a named owner for the gap if the hardware is late.

**Inference** grows with use, and steps when a model or feature ships. An AI release is two shapes: a transient spike on launch on top of a persistent step. Declare them separately. The spike can often be rented; the step should be planned.

Inference is now the larger share. One analyst estimate puts it at about two-thirds of AI compute (Bloomberg Intelligence, as cited by ClearML, June 2026). Plans built around training cycles undercount it.

### The token is not a uniform driver

Reading a prompt (prefill) and writing an answer (decode) load the hardware differently. Prefill is limited by compute; decode by memory bandwidth [104]. One price per token misprices prefill-heavy, decode-heavy and long-context work, so many teams now size and even run the two as separate pools [104].

Three things move the coefficient fastest:

- **Output length.** Reasoning models can write ten to a hundred times more tokens per query (as cited by ClearML, June 2026).
- **Context length.** Long prompts and agent memory grow the cache that every request carries.
- **Cache hits.** Reused prompt prefixes skip prefill and cut the capacity needed (NVIDIA, September 2026).

Each is a product decision with a capacity cost. Treat a change in any of them as a new version of the coefficient, with an owner. "The unit economics of inference are non-stationary," as the FinOps Foundation puts it [106].

### Some demand is a policy, not a forecast

An agent fleet's owner holds the dial: budget caps, tokens per task, retry rules. A volume forecast for it is a forecast of the team's own choices. So let its declaration be the policy itself, with an alert when spending runs ahead of the cap (Section 11).

### Topology is a shape

A fleet can hold enough chips and still be unable to place a job. Training needs contiguous accelerators in one interconnect domain; small jobs scattered across machines leave fragments no large job can use [103]. This is the "geometry" failure of Section 6.4 [18]. The seed paper calls this a *shape*: capacity of the right kind, in the right place, at the right time (Section 6.1). Plan shapes, not counts.

### A busy chip isn't a productive one

Utilization says the chip was allocated. It doesn't say the work moved forward. Productivity goodput splits lost time into slices: time not scheduled, time lost to failures and restarts, and time running inefficient code [105]. Each slice has a different owner: the scheduler, the reliability team, the model team. Measure each one before buying more.

### Buying capacity comes in lanes

Accelerators are bought on different clocks, at different prices:

- **Owned or colocated clusters:** the longest lead time, the lowest unit cost, the most risk if demand moves.
- **Term reservations:** capacity held for a period, often with a minimum commitment and an early start date.
- **On-demand:** paid as used, when it's available.
- **Spot, preemptible, batch or flex:** the cheapest, can be taken back, and suits work that can wait.

"You don't 'scale' as much as you 'get capacity'" (O'Reilly Radar, March 2026). A common pattern is a reserved or owned baseline for steady traffic, with rented capacity for surges (NVIDIA, September 2026). In the paper's terms, each lane is a supply layer with its own commit point, and each workload belongs in the cheapest lane that still meets its value and urgency ([buffers and reserves](concept-buffers-and-reserves.md)).

## A worked example

*Everything below is invented to show the shape. It uses the seed paper's Product A, which adds an assistant feature.*

**The declaration.** At its target, the assistant has 1,000,000 daily users making 5 requests each: 5,000,000 requests a day. The busiest hour carries 12% of the day, so peak is 600,000 requests an hour, or about 167 a second. Each request reads 2,000 tokens and writes 400.

**The load at peak.**
- Prefill: 167 × 2,000 ≈ 333,000 tokens a second.
- Decode: 167 × 400 ≈ 66,700 tokens a second.

**The coefficient.** Load tests at the agreed latency target show one accelerator handles 25,000 prefill tokens a second, or 2,500 decode tokens a second.
- Prefill pool: 333,000 ÷ 25,000 ≈ 13.3, so 14 accelerators.
- Decode pool: 66,700 ÷ 2,500 ≈ 26.7, so 27 accelerators.
- Total: 41 accelerators at peak, or about 0.25 per peak request a second.

**Two shapes.** Launch week is expected to run 1.5 times the steady peak: about 62 accelerators. The persistent step (41, plus spares) goes to a reserved baseline, ordered at its commit point. The spike (about 21 more, for two weeks) is rented on demand and released.

**The drift.** Six months later, the team switches to a reasoning model that writes four times as many tokens. Decode load becomes about 266,700 tokens a second, and the decode pool becomes 107 accelerators. The total goes from 41 to 121. Nothing about the users changed. The coefficient did. Without an owner and a version, this arrives as a bill nobody planned, in a market with no spare chips.

## What to do first

1. **Name the unit for each layer:** megawatts, accelerator-hours, tokens per second at a latency target.
2. **Measure goodput, not utilization,** and give each lost slice an owner [105].
3. **Split the pools that behave differently:** training and inference; prefill and decode; guaranteed and flexible work.
4. **Declare training runs and model launches** with dates for each stage and an owner for the gap.
5. **Map each workload to a buying lane,** and write down why.
6. **Write the arbitration rule before you need it.** When accelerators are short, who decides between teams, or between internal and external demand? Operators publish splits, not the rule [90, 102]. Agree the rule while nobody is waiting.

## Where we're unsure

Open questions; the thread for all of them is [#45](https://github.com/anacay/cpp/discussions/45).

1. **Is the token the right business driver,** or should the coefficient hang on something users value, such as tasks completed or questions answered?
2. **How should reasoning effort be declared?** It changes the coefficient more than user growth does, and it is often decided late.
3. **What does a first accelerator cluster use as a reference class,** when the team has no history at all?
4. **When does owning beat renting** for a mid-sized company, once utilization and goodput are measured honestly?

## Where this comes from

Seed paper: Section 5.1 (the coefficient), Section 5.4 (declarations), Section 6.1 and 6.2 (shapes, lead times and fungibility), Section 8.2 (walking the commit points), Section 8.3 (accepted substitutes), Section 11 (what changes in the AI era) and Section 13 (limits). The references cited by number are in the paper's references. The worked example is invented. The sources below are new to this page and were checked in December 2026.

**Sources.**

- Ali, S. D. "Why capacity planning is back." O'Reilly Radar, 2 March 2026: https://www.oreilly.com/radar/why-capacity-planning-is-back/
- Emberson, L., & Sevilla, J. "Is a compute crunch coming?" Epoch AI, Gradient Updates, 25 May 2026: https://epoch.ai/gradient-updates/is-a-compute-crunch-coming
- Marshall, M. "79% of companies say their GPUs sit idle at least half the time." VentureBeat, 23 October 2026 (VB Pulse surveys, July to September 2026): https://venturebeat.com/ai/ai-bubble-update-79-of-companies-say-their-gpus-sit-idle-at-least-half-the-time-yet-most-plan-new-ai-platforms
- Knowles, C. "Cast AI report finds 5% GPU use in Kubernetes clusters." IT Brief Australia, 22 April 2026 (reporting Cast AI's 2026 State of Kubernetes Optimization Report): https://itbrief.com.au/story/cast-ai-report-finds-5-gpu-use-in-kubernetes-clusters
- Wolf, A. "Inference is the new bottleneck: how to plan GPU capacity for production AI." ClearML, 25 June 2026 (cites Bloomberg Intelligence on inference share and published figures on reasoning-model output): https://clear.ml/blog/inference-is-the-new-bottleneck-how-to-plan-gpu-capacity-for-production-ai
- Gambhir, P., & Manohara, M. "How to size GPUs for AI inference and TCO without overspending." NVIDIA Technical Blog, 1 September 2026: https://developer.nvidia.com/blog/how-to-size-gpus-for-ai-inference-and-tco-without-overspending
