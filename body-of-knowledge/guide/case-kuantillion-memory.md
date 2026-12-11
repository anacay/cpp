---
title: Case 4: Kuantillion Cloud in a memory shortage
seoTitle: Case 4: Kuantillion Cloud in a memory shortage, an infrastructure capacity case
short: The fictional hyperscaler of Case 3, one year on. Memory stays short for every buyer through 2027–28, and money can't buy more of it. The situation in brief, with the practice's answer beside it.
description: A fictional hyperscaler through a two-year memory shortage, 2027–28, built on the public record of late 2026. An infrastructure capacity planning case, with the practice's answer.
kind: case
order: 4
cadence: all
altitude: all
levels: learning, practicing, leading
seed: 3, 5, 6, 9.3, 10
author: Guillermo Martinez
reviewers:
---

*Provenance, dated 11 December 2026. Written in December 2026 from the seed paper and public sources. Kuantillion Cloud is a fictional name, as in [Case 3](case-kuantillion-cloud.md). The scenario is invented; the market facts it starts from are public and dated, and are labeled. It contains no confidential information and describes no company's internal practice. Anyone can develop it; its first author doesn't extend it after 13 December 2026.*

This is the practice's third problem-space case, and its second with a full answer beside it. It follows the company of Case 3 into the next shortage. The case sets out the problem and prescribes nothing. A companion page then works the problem through the practice's body of knowledge, and names where that body of knowledge runs out.

## The situation

Kuantillion Cloud runs one of the largest computing fleets in the world. It sells cloud, and it builds its own AI. In 2026 it stretched its older flash drives through a flash shortage ([Case 3](case-kuantillion-cloud.md)). Now memory is short too.

By late 2026 the public record points one way:

- **Memory makers expect 2027 to be their tightest year,** and say demand will stay above supply for years. *Reported.*
- **New memory plants start in 2027–28,** and at least one won't be in full production until 2030. *Reported.*
- **Prices rose fast in 2026,** and most of next year's output is already pledged under long, prepaid agreements. *Reported.*
- **Makers favor their largest and AI customers,** and some buyers are filled at a fraction of what they order. *Reported.*
- **Forecasters disagree about 2028.** One sees prices turning down that year; the makers see no balance in sight. *Reported.*

In the scenario, all invented: it is January 2027. Kuantillion's high-memory machines now take four quarters to arrive, not two. Its supplier confirms 70% of its memory order. Memory costs twice what it did per GB; cores cost the same. Flash and hard drives are tight as well. *Speculated, as a scenario; the falsifier is the forecasters' base case, in which prices start falling in early 2028.*

Inside Kuantillion, four kinds of demand draw on the same memory: cloud customers under contract, cloud growth on demand, its own AI training, and its own products' serving. Each team's plan was set in the annual cycle, when memory was merely expensive. *Inferred, from the industry's public shape.*

## The answer, in brief

The [strategy](case-kuantillion-memory-practice.md) works the problem through the practice's body of knowledge. Its spine [argued]:

1. **Re-baseline the plan, then re-check its safeguards.** The annual plan's curves are locked to a world that ended. Restart from a dated snapshot, and name an owner and a size for every reserve before anyone reaches for it. See [re-baseline](case-kuantillion-memory-practice.md#first-re-baseline-the-plan) and [the safeguards](case-kuantillion-memory-practice.md#then-re-check-the-safeguards).
2. **Measure the memory you hold,** service by service, at the peak that matters. See [move 1](case-kuantillion-memory-practice.md#1-measure-the-memory-you-hold).
3. **Govern the scarce dimension.** One ranked list and one forum decide who gets memory, and efficiency counts as supply. See [move 2](case-kuantillion-memory-practice.md#2-govern-the-scarce-dimension).
4. **Secure what supply you can,** including the memory inside retiring servers. See [move 3](case-kuantillion-memory-practice.md#3-secure-what-supply-you-can).
5. **Free memory in the fleet,** and make efficiency the real supply, with thirteen tools. See [move 4](case-kuantillion-memory-practice.md#4-free-memory-in-the-fleet) and [the tools](case-kuantillion-memory-practice.md#making-efficiency-the-real-supply).
6. **Shape demand, and degrade on purpose.** Decide in advance what gives when memory can't be had. See [move 5](case-kuantillion-memory-practice.md#5-shape-demand) and [degrade on purpose](case-kuantillion-memory-practice.md#degrade-on-purpose).
7. **Choose between cloud customers and the company's own AI** with floors set in the annual plan, not on the night. See [inside Kuantillion](case-kuantillion-memory-practice.md#inside-kuantillion-cloud-customers-and-ai-competing-for-the-same-memory).

## Why it is hard

- **Money doesn't fix it.** In most shortages a buyer can pay more. Here the supply is pledged for years, so the memory Kuantillion already owns is the only memory it can count on.
- **Memory can't be stretched like compute.** A service short of CPU slows down; a service short of memory is killed. Freeing memory spends something else: latency, flash, disk reads or redundancy.
- **Two businesses share one fleet.** Cloud customers bring revenue now and trust. Kuantillion's own AI brings the future. Both ask for the same modules.
- **The annual plan is behind.** Its forecasts, floors and buffers were sized for a world with ordinary lead times.
- **Flash is tight at the same time.** The levers that move cold memory to flash spend the supply Case 3 was stretching.

## What's in the case

The [strategy page](case-kuantillion-memory-practice.md) is long, in five parts:

1. **The problem:** why a memory shortage differs from a GPU shortage, the public record, the scenario, and what changes in the numbers.
2. **The response:** the re-baseline and safeguards, the five moves, thirteen tools, Service X through 2027, what each lever risks, degrading on purpose, the organic plan and how to forecast it, the work on the floor, and what carries over from Case 3.
3. **Where you sit:** inside Kuantillion; smaller buyers; a streaming service from [Case 2](case-popcorn-pajamas.md); and APIs in a shortage.
4. **Running it:** a weekly dashboard, and what goes wrong.
5. **Looking ahead:** earlier shortages, how it ends, and what AI and automation can change.

## How to use it

- **Pick the part closest to your work.** Ask how your organization would decide it before you read the answer.
- **Read the answer critically.** Every judgment that goes past the paper is marked [argued]. Challenge the ones you'd do differently.
- **Join the discussion.** Challenge a number, add a source, or tell us where the case gets your fleet wrong.
- **Try an exercise at your level.**
  - *Learning:* a service holds 5,600 GB at its worst hour and 5,520 GB at its 99th percentile over a quarter. Which figure is its baseline, and what covers the difference?
  - *Practicing:* list three ways to free 10% of one service's memory, and what each spends instead.
  - *Leading:* draft the rule that decides who goes short between cloud customers and the company's own AI, and say who signs it before any shortage.

- [How the practice solves it](case-kuantillion-memory-practice.md)
- [Case 3: Kuantillion Cloud](case-kuantillion-cloud.md)
- [Discuss it on GitHub](https://github.com/anacay/cpp/discussions)
