---
title: Kuantillion in a memory shortage: the lab's seat
seoTitle: Case 4: a frontier AI lab in a memory shortage
short: Case 4 from the customer's side. How Velloran Labs' capacity planner, finance lead and engineers plan 2027 on a contract whose deliveries depend on memory nobody can buy.
description: Case 4 from a frontier AI lab's seat: capacity planning, finance and engineering through a memory shortage, on a cloud contract that delivers late.
version: 1.0
locked: 2026-12-13
kind: case
order: 4.2
cadence: annual, quarterly, monthly, weekly
altitude: envelope, portfolio, launch, unit
levels: practicing, leading, capital, supply
seed: 4, 5, 5.4, 6.1, 6.2, 6.4, 6.5, 6.7, 9.2, 9.3, 11, 13
author: Guillermo Martinez
reviewers:
---

*Case 4, from the other seat. The [case page](case-kuantillion-memory.md) sets out the situation. [CPP Publication 1](pub-short-for-everyone.md#7-the-labs-seat) gives the short version. The [strategy page](case-kuantillion-memory-practice.md) answers it from Kuantillion's side, and sketches [the lab's side of the contract](case-kuantillion-memory-practice.md#the-other-seat-velloran-labs-side-of-the-contract). This page sits inside the lab. Related: Section 6.5, Section 6.7, Section 11. Discussion: open a thread under Proposals.*

*Provenance, dated 11 December 2026. Written in December 2026 from the seed paper and public sources. Velloran Labs is fictional. It is a composite, shaped on what several frontier labs announced, filed or were reported to do in 2025–26. Its numbers are invented and illustrative. Nothing here describes how any real lab plans, pays or allocates. It uses no confidential information. Anyone can develop it; its first author doesn't extend it after 13 December 2026.*

## How this page is organized

Three chairs, then what they share. The reading of each chair is this page's judgment, marked [argued]: reasoned, not measured.

1. **The capacity planner:** the unit, the delivery range, and the date of the next training run.
2. **The finance lead:** what is owed, 2027 at three fills (shares of the order delivered), cost per token, and the board's question. A token is a small piece of text a model reads or writes; AI work is priced per token.
3. **The engineers:** training on 70%, less memory on each chip, serving levers, research, and flash.
4. **Shared:** the contract, a provider that is also an investor and a rival, other clouds, and three objections.

On the strategy page, four parts matter most to a lab. They are the AI levers in [move 4](case-kuantillion-memory-practice.md#4-free-memory-in-the-fleet), [who runs out first](case-kuantillion-memory-practice.md#who-runs-out-first), [the lab's side of the contract](case-kuantillion-memory-practice.md#the-other-seat-velloran-labs-side-of-the-contract) and [APIs in a shortage](case-kuantillion-memory-practice.md#apis-in-a-shortage).

**If you lead the lab, the through-line** [argued]. Six decisions, in this order. First, learn which binds, meaning which runs out first: memory on each chip, or the count of chips. Each AI chip carries its own fast memory, stacked beside it, called HBM (high-bandwidth memory). Second, publish the run's date as a range. Third, write the 70% row's choices down before it happens. Fourth, cap the [bridge](/glossary/#term-bridge), capacity rented elsewhere to cover the gap, in dollars, and give it an end date. Fifth, set the research floor, the least compute research is guaranteed, on the record. Sixth, take the seven terms to the next contract talk. Leave the lever order to the engineers, and the queue above the floor to the forum. The provider's version is [leading through it](case-kuantillion-memory-practice.md#leading-through-it-decisions-in-order).

Every number about Velloran is invented and illustrative. The numbers agree with the strategy page's [worked example](case-kuantillion-memory-practice.md#the-other-seat-velloran-labs-side-of-the-contract). That example plans 400,000 accelerators, chips built to do the heavy math for AI, by mid-2027, and shows deliveries of 100%, 85% and 70%.

## What the public record says about labs

These are reported facts, each dated. They come from several labs. None describes Velloran.

- **Commitments run far ahead of revenue.** One lab's filing lists about $895 billion of purchase commitments and leases. Its revenue for nine months was about $33 billion (The Register, November 2026). Another lab reportedly cut its compute target through 2030 from about $1.4 trillion to about $600 billion (Benzinga, citing CNBC, February 2026).
- **Most of it is owed whatever happens.** Of the $895 billion, only about $213 billion lets the lab avoid payment (The Register, November 2026).
- **Customers commit for far less.** The same lab contracts for compute 12 to 18 months ahead. Its customers' contracts often let them cut their use with little notice (Fortune, October 2026).
- **Labs buy from several clouds, on several chips.** One lab says it trains and serves on three chip families, and sells through three clouds (the lab's announcement, April 2026).
- **Capacity bought late costs more.** One analyst read a lab's filing this way: short-term capacity was about half of one quarter's compute bill. The blended cost of an accelerator-hour rose from about $3.10 to about $5.65 (Tunguz, November 2026, analyst's estimate).
- **Serving is only part of the compute.** Serving means running finished models for users; training builds them. At one lab, serving was about half of compute spend in 2025 (Epoch AI, November 2026).
- **The final run is a small part of research.** One estimate puts a lab's final training runs near a tenth of its research compute in 2024. Experiments took most of the rest (Epoch AI, March 2026).
- **New capacity shows up as looser limits.** In May 2026 one lab said it would get more than 300 megawatts of data-center power at another company's site within the month. It said it would raise its products' usage limits (Axios, May 2026).
- **Deliveries slip.** Data centers being built for one lab reportedly moved from 2027 to 2028, for want of labor and materials (Tom's Hardware, citing Bloomberg, December 2025).
- **The specification moves.** An AI chip's memory sits beside it in stacks of memory chips; fewer layers means less memory. One accelerator maker was reported to be weighing 8-layer memory stacks in place of 12-layer ones. The same report had a memory bandwidth target lowered by about 13% (TrendForce News, October 2026).
- **Suppliers are also rivals and sales channels.** Reporting on one lab's filing notes that its cloud providers are suppliers and potential competitors. About 44% of its nine-month revenue came through cloud marketplaces (The Register, November 2026).
- **Big runs fail often.** Meta reported 466 interruptions in 54 days of one training run, on up to 16,000 accelerators. About 78% of the unexpected ones were put down to hardware (Grattafiori et al., 2024, preprint).

## The planner's chair

### One unit for each part of the plan

The contract counts accelerators. No part of Velloran's own plan does [argued]. Announced deals often count megawatts instead, and chips differ by family and generation. Convert either to the units below with a dated [coefficient](/glossary/#term-coefficient), a conversion factor with a date and an owner [argued]. [Capacity planning for AI accelerators](accelerators.md) gives each part of a plan its own unit. In a memory shortage, add two more rows:

| Part of the plan | Unit | Why |
|---|---|---|
| The contract | Accelerators accepted, by site and quarter | What Kuantillion counts and bills |
| Training | Accelerator-days of goodput, in one cluster | A run needs chips that sit together and make progress |
| Serving | Tokens a second at a latency target | What users feel |
| Memory | GB on each chip, and GB in each host | What the shortage changes without changing the count |
| Flash | TB for each accelerator, by class | What a delivered host may lack ([flash in 2027–28](case-kuantillion-memory-practice.md#flash-in-2027-28-the-same-problems-harder)) |

*In the table, goodput is the share of scheduled time that ends as saved progress. A host is the server that holds the chips. Flash, storage chips that keep data with the power off, comes in classes: cheap drives for space, and drives rated for heavy writing.*

Keep the conversions as coefficients, with owners and versions (Section 5). Tokens per accelerator is one. Accelerator-days per run is another. Each drifts when the chip's memory changes [argued].

### Plan on a range, by quarter

Velloran starts 2027 with 240,000 accelerators in service. Its plan adds 160,000 by mid-year. All figures are invented and illustrative. The table counts thousands in service at each quarter's end.

| Delivered by mid-2027 | Q1 | Q2 | Q3 | Q4 | Accelerator-years in 2027 |
|---|---|---|---|---|---|
| 100%: the plan | 300 | 400 | 400 | 400 | 375,000 |
| 85% | 280 | 340 | 370 | 400 | 347,500 |
| 70% | 250 | 280 | 310 | 340 | 295,000 |

The last column adds the four quarters and divides by four. It counts each quarter at its closing figure, to keep the sums simple.

The fill rate is the share of what was ordered that arrived by its due date. **A fill rate on the total hides the fill on what is still to come** [argued]. The plan adds 160,000 accelerators in the first half. The 85% row adds 100,000 of them, which is 62.5%. The 70% row adds 40,000, which is 25%. So ask for the fill rate on the tranche, the batch of deliveries, still due, not on the contract.

The range should carry four more things [argued]:

- **Where.** A training run needs its accelerators in one cluster, chips wired together at one site (Section 11). For example, 280,000 accelerators spread over five sites are not 70% of one cluster.
- **What.** Memory on each chip, memory in each host, and flash by class. A count can hold while all three fall.
- **How sure.** Ask for each quarter as a range with odds. Kuantillion's own [forum](/glossary/#term-forum), the body that ranks who gets scarce supply, reads its suppliers that way ([longer lead times](case-kuantillion-memory-practice.md#longer-lead-times-wider-errors)).
- **Why.** Ask which part held each late tranche: chip memory, host memory, flash, power or network. Kuantillion's own plan reports late servers by blocking part ([move 3](case-kuantillion-memory-practice.md#3-secure-what-supply-you-can)).

Put each shortfall on a fulfillment ledger of Velloran's own, with an owner and a date (mechanism 5). The ledger lists every gap between what was asked for and what supply has confirmed. The numbered mechanisms on this page are the seed paper's thirteen (Section 9.2).

### Set the run's date, and defend it

A training run's date is a [declaration](/glossary/#term-declaration), not a forecast (Section 5.4): a signed commitment that firms up in stages and is scored against what happens. Its date rests on three numbers: the useful work it needs, the accelerators it gets, and its goodput. Goodput is the share of scheduled time that ends as saved progress [105].

For example, invented and illustrative. The next run needs 16.2 million accelerator-days of useful work. At a goodput of 0.9, that is 18 million scheduled. The run starts on 1 July 2027.

| Training accelerators | Days at goodput 0.9 | Finishes | Days at goodput 0.8 |
|---|---|---|---|
| 150,000: the plan | 120 | 29 October 2027 | 135 |
| 130,000: the 85% row | 138 | 16 November 2027 | 156 |
| 90,000: the 70% row | 200 | 17 January 2028 | 225 |

At a goodput of 0.8, the run needs 16.2 ÷ 0.8 = 20.25 million scheduled days. The table assumes time scales with accelerators, which a real run may not. It also holds the mid-year split for the whole run. And it puts every training accelerator on the one run, to keep the sums simple. By the public estimate above, experiments would take most of them.

![Two panels. Accelerators in service through 2027, in thousands, from 240: the plan reaches 400 by mid-year, the 85% case 340 and the 70% case 280. The fill on the 160,000 still due is 100%, 62.5% and 25%. Below, the next training run takes 120, 138 or 200 days, finishing 29 October, 16 November or 17 January 2028. Illustrative.](figures/case4-lab-delivery-range.svg)

*Illustrative.* At 70% of the total, only a quarter of the tranche still due arrives. The run then finishes 80 days later than planned.

Four rules for the date [argued]:

1. **Publish the 85% date.** Give leaders 16 November, with 29 October and 17 January beside it. A single date hides an 80-day range. The 85% row is the middle case here by assumption. Once Kuantillion gives odds, publish the row they point to.
2. **Name what moves it.** Delivery moved the date by 80 days here. A goodput fall of 0.1 moved it 25 more. Both belong in the declaration.
3. **Tell the launch the range.** Evaluation, safety testing and serving capacity each commit against the run's end. Give them the range, and the date each must decide by (Section 6.5). Keep those dates on one plan, with an owner for each. Re-issue it the day the range moves [argued].
4. **Record declared against actual.** Score each run: declared days, actual days, and the cause of the gap. The record tightens the next range (Section 5.4).

## The finance chair

### What the lab owes, and when

Velloran's commitments differ in what triggers them. List them in a commitment register, by trigger, the event that makes each one due (mechanism 11) [argued]:

| Commitment | Owed when | In a shortage |
|---|---|---|
| Kuantillion's contract, by tranche | A tranche is accepted | The bill falls when delivery slips; the minimum should fall with it |
| A prepayment to Kuantillion | Before delivery | It sits with the supplier until deliveries earn it back |
| A memory supply agreement | On its schedule, taken or not | Owed even if no host is built to hold the memory |
| Capacity at a second cloud | By its own contract | The bridge, at short-term prices |
| Customers' minimums to Velloran | By their contracts | Shorter than the supply, by the public record |

[The public record above](#what-the-public-record-says-about-labs) shows the mismatch. A lab commits for years, to serve customers who can cut their use with little notice. One analyst's answer is customer minimums as long as the supply contracts (Tunguz, November 2026). The strategy page asks Kuantillion for the same match, one link up the chain ([where the seats collide](case-kuantillion-memory-practice.md#the-other-seat-velloran-labs-side-of-the-contract)).

### 2027 at three fills

Invented and illustrative. An accelerator costs $20,000 a year. Velloran prepaid 10% of the planned 2027 bill on 1 January. Kuantillion credits 10% of each invoice against it. The example assumes billing from acceptance, when a delivered tranche passes its tests, and no minimum on a tranche that hasn't arrived.

| 2027, in $ million | 100% | 85% | 70% |
|---|---|---|---|
| Accelerator-years delivered | 375,000 | 347,500 | 295,000 |
| Bill, at $20,000 each | 7,500 | 6,950 | 5,900 |
| Prepaid on 1 January | 750 | 750 | 750 |
| Credited against the bill | 750 | 695 | 590 |
| Cash paid in the year | 7,500 | 7,005 | 6,060 |
| Prepayment still with Kuantillion in December | 0 | 55 | 160 |
| Cash for each accelerator-year delivered, in dollars | 20,000 | 20,158 | 20,542 |

Cash paid is the prepayment, plus the bill, less the credit. At 70%, that is 750 + 5,900 − 590 = 6,060.

Three readings [argued]:

1. **Velloran pays less, not more.** At 70% it pays $1,440 million less than plan. The shortage shows up as time, not as cost. That holds only while minimums follow delivery. A fixed minimum of $7,500 million would buy 295,000 accelerator-years at about $25,400 each.
2. **The prepayment is the exposure.** $160 million is paid for and not yet received. It is small here because the prepayment is 10%. Credited first, the $750 million would be earned back inside the first quarter at every fill. Prepayments of 30 to 40% of a contract's value were reportedly discussed at one memory maker (Tom's Hardware, citing Reuters, May 2026).
3. **The budget is now too large.** $1,440 million of approved spend has nothing to buy. Decide in advance whether it funds a bridge or stays unspent.

**What a bridge costs.** Suppose Velloran rents 60,000 accelerators elsewhere for the second half. The run can't span two clouds. So the bridge takes serving, and frees 60,000 chips at Kuantillion. That puts training back at 150,000, if the freed chips sit in the run's cluster. At an invented $40,000 a year, the bridge costs 60,000 × ½ × $40,000 = $1,200 million. The same capacity from Kuantillion would have cost $600 million. So the premium is $600 million, or $7.5 million for each of the 80 days. The whole $1,200 million fits inside the $1,440 million left unspent. Set the premium against what those days are worth to the roadmap. Nobody has published a way to price those days ([where we're unsure](case-kuantillion-memory-practice.md#where-were-unsure), question 6).

### Cost per token points the wrong way

Finance watches cost per token. In a delivery shortfall, it improves [argued]. The figures are invented and illustrative, at the mid-2027 run rate. A serving accelerator carries 40 billion tokens a year. The plan serves on 200,000 accelerators, so it serves 8,000 trillion tokens a year. The table holds tokens served flat across the three fills. If demand grows instead, serving claims arriving chips first, and the run slips further [argued].

| Mid-2027 run rate | 100% | 85% | 70% |
|---|---|---|---|
| Accelerators | 400,000 | 340,000 | 280,000 |
| Compute bill a year, in $ billion | 8.0 | 6.8 | 5.6 |
| All compute, per million tokens | $1.00 | $0.85 | $0.70 |
| Serving accelerators | 200,000 | 200,000 | 190,000 |
| Serving only, per million tokens | $0.50 | $0.50 | $0.475 |

At 70%, all compute per token costs 30% less. Nothing got more efficient. Training and research shrank, and serving squeezed 5% more from each chip. So report three figures together: cost per token, days on the run, and accelerators for research [argued].

![Three small bar charts for deliveries of 100%, 85% and 70% by mid-2027. Cost per million tokens falls from $1.00 to $0.85 to $0.70. Days on the training run rise from 120 to 138 to 200. Training accelerators fall from 150,000 to 130,000 to 90,000. Illustrative.](figures/case4-cheaper-per-token.svg)

*Illustrative.* Cost per token falls 30% at the 70% fill, because training and research shrank. Read it beside days on the run and training accelerators.

### If memory doubles in price

A fixed contract price shields the tranche already signed. Two things stay exposed: the expansion, if it is priced at delivery, and capacity bought short-term [argued].

For example, invented and illustrative. Suppose memory is 30% of an accelerator's yearly price. That is a high case: a yearly price also covers power, space, operations and margin [argued]. One analyst firm put memory near 30% of the largest providers' capital spending in 2026 (SemiAnalysis estimate, via Tom's Hardware, April 2026). If memory doubles, $20,000 becomes $26,000. Serving on that capacity goes from $0.50 to $0.65 per million tokens. To hold $0.50, each chip must carry 52 billion tokens a year, not 40.

- **The step, in money.** On 100,000 expansion accelerators it is 100,000 × $6,000 = $600 million a year.
- **Providers did raise prices in 2026.** One raised reserved accelerator prices, for capacity booked ahead for a term, by about 15%, then by about 20% ([the link](case-kuantillion-memory-practice.md#the-link-one-wafer-many-markets)).
- **Ask for the step in writing, both ways.** If memory falls in 2028, the step should fall too.

### The board's question

"Why are we paying for capacity we don't have?" Answer it line by line [argued]:

| What the board sees | At 70%, in this invented example | The true line |
|---|---|---|
| A contract worth tens of billions | $6,060 million paid, against $7,500 million planned | Velloran pays on acceptance, so it paid $1,440 million less |
| A prepayment | $160 million not yet earned back | Paid for, not received. Ask what secures it |
| A model that is late | 200 days, not 120 | The real cost, and it is on no invoice |
| A lower cost per token | $0.70, not $1.00 | Not a saving. Research and training shrank |

The question has a harder form. If Velloran's own demand fell, its minimums would still be owed. That is the risk the public filings describe. Give delivery risk and demand risk separate lines in the register [argued].

**Who hears what** [argued]. Take the table to the board before it asks, with one decision attached: fund the bridge up to a stated cap, or accept the later date. Tell customers which limits are tightening, and until when. A usage limit with a date is a plan. Tell investors the commitments by trigger, and that a lower cost per token is not a saving. All three should hear the same delivery range.

## The engineers' chairs

### Training on 70% of the accelerators

There are four choices, and each has a cost [argued]:

| Choice | What it spends |
|---|---|
| Run longer on what arrived | Calendar time: 200 days, not 120 |
| Shrink the run: a smaller model, or less data | Capability, known only after the run |
| Wait for the full cluster | A later start, and the same date risk. The arrived chips run experiments meanwhile |
| Bridge at another cloud | Money, a port to other chips, and data to move |

Failures grow with the size of the run. Meta measured a mean time to failure, the average run time before something breaks, of 7.9 hours for jobs on 1,024 accelerators. It projected 1.8 hours at 16,384, and 0.23 hours at 131,072 (Kokolis et al., 2024, preprint). Those are its clusters' rates, not a law.

**Price the checkpoint.** A checkpoint is a saved copy of the run's progress, so a failure loses only the work since the last one. The same paper uses a classic rule. The best interval is the square root of twice the checkpoint's cost, times the time between failures. For example, if a checkpoint takes 1 minute and a failure comes every 108 minutes, the interval is √216. That is about 15 minutes, or 96 checkpoints a day. Each one is a burst of flash writes ([who runs out first](case-kuantillion-memory-practice.md#who-runs-out-first)).

**At Velloran's size, the rule changes the question.** The example above uses the rate projected for 16,384 accelerators. At the rate projected for 131,072, a failure comes about every 14 minutes. The rule then gives an interval near 5 minutes, or 288 checkpoints a day. A run that restarts whole on every failure would lose over a third of its time. That is this page's arithmetic, and illustrative. So a goodput of 0.9 at this size assumes a failed host is replaced without restarting the run. Ask whether the training stack does that before you publish the date [argued].

**Fewer spares means lower goodput.** A run on 90,000 accelerators, with none held back, stalls on every failure. Hold a few percent as spares, and count them in the ask [argued].

### Less memory on each chip

The count can hold while the chip changes. Its own memory, the HBM stacked beside it, can shrink. The strategy page records the report of 8-layer memory stacks ([move 4](case-kuantillion-memory-practice.md#4-free-memory-in-the-fleet)).

For example, invented and illustrative. A chip was to carry 300 GB of memory. It ships with 200 GB, a third less. The serving model's weights, the learned numbers that make up the model, take 100 GB. The cache holds the model's working state for each conversation, so it can reply without rereading it. It had 200 GB, and now has 100 GB. Memory fell by a third, and the cache fell by half.

- **Serving:** half the cache means half the conversations on a chip, or half the context for each.
- **Training:** a smaller batch on each chip, or a model split across more chips.
- **The plan:** the tokens-per-accelerator coefficient is now wrong. Restate it from the delivery date, and log the break (mechanism 6).

Size next year's caches on the lower figure until the specification is final.

### Serving: some levers save memory, and some spend it

The published levers don't all pull the same way. Each result below is its authors' own, on their workloads. The last two columns are this page's reading [argued].

| Lever | Published result | Memory on the chip | What it spends |
|---|---|---|---|
| Quantize the weights to 4 bits | About 1.8 times smaller than 8-bit, with 1% or less accuracy lost on the tasks shown (NVIDIA, vendor, June 2025) | Saves | Quality, tested for each task |
| Quantize the cache | 2.6 times less peak memory (Liu et al., 2024) | Saves | Quality, tested for each task |
| Page the cache | Two to four times the throughput at the same latency (Kwon et al., 2023) | Saves | Little; many serving stacks already do it, so check first |
| Shorten context, or cap output | None needed: the cache grows with every token held | Saves | What users can do |
| Serve a smaller model | None needed: fewer weights on every chip | Saves | Quality |
| Reuse a prompt prefix | About 80% of context tokens came from the cache, in production traces (Arya et al., 2026, preprint) | Spends: the cache must stay resident | Memory-time, for compute saved |
| Speculative decoding | Two to three times faster, with the same outputs (Leviathan et al., 2023) | Spends: a second, smaller model is loaded | Memory, for compute saved |
| A mixture-of-experts design | 37 billion of 671 billion parameters active for each token (DeepSeek-AI, 2024, preprint) | No saving: all the weights stay loaded | Nothing; it saves compute |

*Terms in the table: to quantize is to store each number in fewer bits. Paging the cache stores it in small blocks, so less sits idle. A prompt prefix is the shared start of many requests. In speculative decoding, a small model drafts words and the large model checks them. A mixture-of-experts model uses only part of its weights for each token.*

Order the levers by what they spend, as the strategy page does for flash [argued]. First come the levers that save memory and cost little. Then come the ones that cost quality, each behind a test. The ones that spend memory to save compute go last, while memory on the chip is the short part. That order flips when the count of chips binds. A lever that halves compute frees whole accelerators, and each carries its memory. In the 70% row above, the count binds. So check which binds before you order the levers [argued].

**Order them by date as well.** First check which binds, as above. When the count of chips binds, the levers that spend memory to save compute come first, and most are settings. Other settings land this quarter too: cache retention, context caps and checkpoint intervals. Quantization and cache compression land by mid-year, each behind a quality test. A distilled model, a smaller model trained to copy a larger one, lands later, and spends training accelerators first. A lab can overshoot too: a model family shaped for scarce memory, in the year memory comes back. The strategy page dates the levers and gives the tests ([engineering out of it, by quarter](case-kuantillion-memory-practice.md#engineering-out-of-it-by-quarter)) [argued].

Agree the degraded modes with product owners in advance, in stages ([degrade on purpose](case-kuantillion-memory-practice.md#degrade-on-purpose)). A public usage limit is a degradation mode too. One lab loosened its limits when new capacity arrived (Axios, May 2026).

### Research: the queue, and who decides

The strategy page gives research "whatever is left." A lab's researchers would object [argued]. By one public estimate, experiments are most of a lab's research compute, and the final run about a tenth. Experiments decide whether the big run is worth starting.

- **Give research a floor, not the remainder.** Zero for a quarter is a decision about the model after next. Make it in the forum, on the record (mechanism 10).
- **Run experiments preemptibly above the floor.** They fill what serving leaves idle overnight, and give way at the peak.
- **Date every queue.** A queued experiment gets a start date, or it has been cut ([rule 5](case-kuantillion-memory-practice.md#ten-rules-for-the-trade-off)).
- **Name who decides.** One ranked list covers serving, the run and research. A named leader signs each override, with what it displaced (Section 9.2).
- **Tell researchers the rule, not only the result.** A queue is easier to wait in when its order and its reasons are published. People commit to decisions they dislike when the process is fair (Kim and Mauborgne, 1997) [argued].

No lab publishes who decides, or how often (Section 13).

### Data, checkpoints and flash

Flash, the storage that keeps data with the power off, comes here in a capacity class and a write class. Velloran's flash does four jobs [argued]:

| Use | Class it needs | What goes wrong at 70% |
|---|---|---|
| Training data, staged near the cluster | Capacity | A partial cluster still needs the whole dataset staged |
| Checkpoints | Write | Closer checkpoints write more, as failures rise |
| Serving caches moved off the chip | Write | Less memory on the chip pushes more cache to flash |
| Evaluation sets and results | Capacity | Small, but every delayed run repeats them |

The second and third rows compound. Less memory on each chip sends more cache to flash. More failures bring closer checkpoints. Both land on the write class, the short one in Kuantillion's [flash ledger](case-kuantillion-memory-practice.md#kuantillions-flash-ledger-one-quarter). So ask for flash for each accelerator in writing, by class.

## The contract, from the lab's side

The strategy page lists ten collisions, and a term for each ([where the seats collide](case-kuantillion-memory-practice.md#the-other-seat-velloran-labs-side-of-the-contract)). A lab's lawyer and its finance lead would press seven terms. Some sharpen that list; some are new [argued]:

| Term | What the lab wants | What Kuantillion will say |
|---|---|---|
| "Delivered" means accepted | A chip counts when it runs in a cluster, with its memory, flash and power, and passes a test | Acceptance tests delay billing |
| Minimums follow delivery | No minimum on a tranche that hasn't arrived | Yes, if Velloran's forecast was firm |
| The prepayment is protected | Credited first; refunded, or earning interest, past a stated slip | It paid for parts already bought |
| Fill is reported by class | Velloran's fill beside that of Kuantillion's own AI, each quarter | That is its private plan |
| A bridge is funded | Below a stated fill, Kuantillion pays the premium for capacity elsewhere | Only up to a cap |
| Data can leave | Checkpoints and datasets move out free when a tranche slips | Only after a slip, and once |
| The price step runs both ways | A memory surcharge falls when memory does | With a floor that mirrors its own |

Nobody has published a contract with the fourth term [unmeasured]. It matters most, because it is the only way to check the floor, the share Kuantillion promised Velloran.

**Run the contract as a joint program** [argued]. Terms settle what is owed. They don't keep two plans in step. Hold a monthly delivery review with Kuantillion, on one page: the range, the blocking parts and the open terms. Kuantillion's side of it sits behind the wall, the rule that sends Velloran's forecast to planning only. Name one contact on each side, and agree who escalates to whom before a tranche slips. Inside Velloran, one program lead ties the delivery range to the run, to serving and to research ([running the response as a program](case-kuantillion-memory-practice.md#running-the-response-as-a-program)).

## A provider that is also an investor and a rival

Kuantillion builds its own AI. In the public record, some providers have also invested in their lab customers. The case leaves that open. Three conflicts follow [argued]:

1. **The forum that ranks Velloran also ranks Kuantillion's own AI.** It sees both forecasts. The strategy page's term is a wall: the forecast goes to planning only.
2. **An investor has rights to information.** Keep delivery forecasts and the roadmap out of them, in writing.
3. **The supplier is also a sales channel.** One lab made about 44% of its revenue through cloud marketplaces. A provider that delivers late may also be the lab's largest route to customers.

So Velloran's planner assumes the ranking is not neutral, and plans for it [argued]:

- Ask for the floor in writing, and for the report that proves it.
- Send asks split by [firmness](/glossary/#term-firmness-class), how sure each ask is. Never send the roadmap behind them. An ask marked all firm carries no signal. A supplier that rations will discount it (Section 6.2).
- Keep one other supplier able to take the workload that matters most.

**Read it as a game that repeats** [argued]. Kuantillion ranks Velloran every quarter, and Velloran renews or expands every year. A promise holds in such a game when each side can see the other's moves, and has somewhere else to go. The fill report is the first. The second supplier is the second. Without both, the floor is a promise nobody can check. The strategy page sets out [the game underneath](case-kuantillion-memory-practice.md#the-game-underneath-prices-queues-and-honest-asks).

None of this rules out trust between the two planners. It makes that trust checkable. A supplier's planner who gives a true range early helps the lab plan. A lab's planner who sends asks it will stand behind helps the supplier rank. Keep that working channel open, and keep the terms in writing beside it [argued].

## More than one cloud

A second cloud hedges one supplier's slip. It doesn't hedge the market [argued].

- **It is short of the same memory.** Every cloud draws on the same three makers. A smaller cloud buys through server makers, and waits further back ([if you are not the largest buyer](case-kuantillion-memory-practice.md#if-you-are-not-the-largest-buyer)).
- **Each cloud has its own chips.** A model moved to another chip family needs engineering work, and a coefficient of its own.
- **Two half-clusters are not one cluster.** Serving splits across clouds easily. Experiments split next. The big run splits last, if at all.
- **Contracts reward concentration.** Volume tiers and minimums both pull toward one supplier. Count that discount as the price of the hedge.
- **A bridge needs an end date.** Short-term capacity cost about twice the contract rate in the example above. Give it an owner and a date (Section 6.4). Ask the bridge's supplier for a delivery range too [argued].

Velloran also holds a memory supply agreement of its own. That buys a place in line, and no machines. Could Velloran direct that memory into Kuantillion's builds for its own tranche? No public source shows a lab doing so [unmeasured]. An announced deal that assigns a lab's memory to a provider's servers would settle it.

## Three objections

**"Build your own data centers, and leave."** Labs are building. One lab committed $50 billion to American computing infrastructure in November 2025 (restated in the lab's announcement, April 2026). The record also shows the clock. Sites for one lab slipped by a year. A flagship site's expansion was reportedly dropped in March 2026 (The Register, citing Bloomberg). And a building holds no memory. The servers inside it wait in the same line. Owning moves Velloran onto the supply side of the work: sites, power, contracts and vendors, with lead times in years (Section 6.5). It helps 2029, not 2027 [argued].

**"Efficiency will make the shortage irrelevant."** Efficiency is real supply, and the levers above are how. But two labs' compute spending has grown three to four times a year (Epoch AI, November 2026). Demand took every gain. Several levers also save compute by spending memory. The seed paper cites Jevons on this (Section 11): when using a resource gets cheaper, total use tends to rise. Book each lever as supply, by stage ([tool 1](case-kuantillion-memory-practice.md#1-keep-an-efficiency-pipeline-weighted-by-stage)) [argued].

**"Outbid everyone."** Labs have the cash. One reported more than $100 billion of it (Fortune, October 2026). But paying more moves share, not supply ([move 3](case-kuantillion-memory-practice.md#3-secure-what-supply-you-can)). Two limits are the lab's own. Its memory arrives inside Kuantillion's servers, so its bid passes through a rival's ranking. And each dollar bid is a commitment that outlasts its customers' contracts [argued]. A bidding contest between labs for one allocation raises what each pays, and adds no memory [argued].

## What the practice adds, and where it runs out

By the public record, labs already buy years ahead, use several clouds, and pull engineering levers hard. The practice adds seven habits [argued]:

1. **A delivery range,** with the fill on what is still due, by site and by specification.
2. **A run date kept as a declaration,** with a range, a record and a score.
3. **Asks split by firmness,** and told to the supplier that way.
4. **A commitment register by trigger,** with delivery risk apart from demand risk.
5. **Three figures reported together:** cost per token, days on the run, and research capacity.
6. **Levers booked as supply by stage,** and sorted by what they spend.
7. **Terms settled before the incident,** not in it.

It runs out in five places:

- **What a delayed run is worth.** Nobody has published a way to price it [unmeasured].
- **How large the research floor should be.** The one public figure is a share of spend, at one lab [unmeasured].
- **Whether training time scales with accelerators.** The run table assumes it does [argued].
- **Demand.** The public filings fear falling demand as much as late supply. This page covers supply only.
- **How any lab really decides.** None publishes the mechanism (Section 13).

## What goes wrong

- **A date published as one day.** The run slips 80 days, and every team that planned on the day slips with it.
- **A slip nobody passed on.** The delivery range moved on Monday. Evaluation and safety testing heard on Friday.
- **Fill quoted on the total.** "70% delivered" hid that a quarter of the new tranche arrived.
- **A count accepted without its memory.** The chips arrive a third lighter, and the cache plan is off by half.
- **Cost per token read as good news.** It fell because research stopped.
- **Research at zero by default.** Nobody decided it. The queue just never drained.
- **A lever that spends memory, booked as saving it.** Compute went down, and the memory gap grew.
- **A bridge with no end date.** The second cloud is still billing in 2029.
- **A forecast sent to a rival's planners.** The roadmap went with it.
- **A prepayment with nothing behind it.** The tranche slipped, and the cash stayed where it was.
- **A slip heard from someone else.** The lab learns of a delay from a third party, not from its supplier's planner. It discounts every later range.

**Working if:** the run has a dated range and a record. Every commitment has a trigger in the register. No lever is booked before a test says what it spends.

**Read next.** [Where the seats collide](case-kuantillion-memory-practice.md#the-other-seat-velloran-labs-side-of-the-contract) gives the provider's side of the same contract. [CPP Publication 1](pub-short-for-everyone.md) is the short version of the whole case, to pass on.

## Where this comes from

This page is the practice's own [argued]. That covers Velloran's numbers, the three chairs, the delivery table and the run-date table. It covers the finance example, the reading of cost per token, the lever table's last two columns, the research floor and the seven contract terms. It applies the strategy page's mechanisms to the customer's side. It describes no lab's practice.

**Seed paper:**
- Section 4: the three prices, and practical capacity.
- Section 5 and Section 5.4: coefficients as agreements, and declarations that mature.
- Section 6.1 and Section 6.2: firmness classes, and supply bought through contracts.
- Section 6.4, Section 6.5 and Section 6.7: bridges, commit points, and supply that slips.
- Section 9.2 and Section 9.3: mechanisms 5, 6, 10 and 11, and the cut-line override.
- Section 11: units for AI fleets, a training cluster as a step on both sides, and goodput [105].
- Section 13: what operators don't publish about allocation.

**Related pages:** [planning AI accelerator capacity](accelerators.md), [buying accelerator capacity](buying-accelerators.md) and [planning capacity you sell](selling-capacity.md).

**Sources.** These are new to Case 4, checked 11 December 2026. Reporting is labeled with its outlet. Reporting on filings is paraphrased. Provider statements are used for their terms only.

*Labs' commitments and finance:*
- Mann, T. (2 November 2026). *Anthropic's compute tab could top $1T as Q3 revenue nears $17B.* The Register, reporting an amended filing: https://www.theregister.com/ai-and_ml/2026/11/02/anthropics-compute-tab-could-top-1t-as-q3-revenue-nears-17b/5307089
- Herrera, S., & Kahn, J. (26 October 2026). *Anthropic's S-1 makes clear it's on the hook for billions in compute. Its customers can walk at any time.* Fortune: https://fortune.com/2026/10/26/anthropics-s-1-makes-clear-its-on-the-hook-for-billions-in-compute-its-customers-can-walk-at-any-time-2/
- Mathew, E. (20 February 2026). Report that OpenAI lowered its compute spending target to about $600 billion. Benzinga, citing CNBC, republished by Finviz: https://finviz.com/news/317824/openai-tempers-compute-spending-target-to-600-billion-projects-280-billion-revenue-by-2030-as-mega-funding-round-nears-report
- Tunguz, T. (3 November 2026). *The financial engineering essential for AI in 2027.* Analyst's blog: https://tomtunguz.com/the-financial-engineering-essential-for-ai-in-2027/
- You, J. (18 November 2026). *Anthropic's compute spending is increasing by 4x per year, outpacing OpenAI's 3x.* Epoch AI: https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth
- Denain, J.-S., & Wu, C. (23 March 2026). *Final training runs account for a minority of R&D compute spending.* Epoch AI: https://epoch.ai/gradient-updates/r-and-d-vs-training-compute

*Labs' supply:*
- Anthropic (6 April 2026). *Anthropic expands partnership with Google and Broadcom for multiple gigawatts of next-generation compute.* Lab's announcement: https://www.anthropic.com/news/google-broadcom-partnership-compute
- Axios (6 May 2026). Report that a lab would take computing capacity at another company's data center: https://axios.com/2026/05/06/anthropic-spacex-elon-musk-compute
- Shilov, A. (12 December 2025). *Oracle reportedly delays several new OpenAI data centers because of shortages.* Tom's Hardware, citing Bloomberg: https://www.tomshardware.com/tech-industry/artificial-intelligence/oracle-reportedly-delays-several-new-openai-data-centers-because-of-shortages-tight-material-and-labor-supply-frustrate-expansion-plans-possibly-by-a-year-or-more
- Mann, T. (7 March 2026). *OpenAI and Oracle reportedly abandon TX Stargate expansion.* The Register, citing Bloomberg: https://www.theregister.com/2026/03/07/openai_oracle_dc/
- TrendForce News (27 October 2026). Report on a move from 12-layer to 8-layer memory stacks for a coming accelerator, and a lower bandwidth target. Citing Korean and Chinese press: https://www.trendforce.com/news/2026-10-27/news-nvidias-memory-shake-up-rubin-ultra-rethinks-12-hi-hbm4e-for-8-hi-hbm4-rubin-gpu-bandwidth-cut-13/

*Engineering:*
- Grattafiori, A., Dubey, A., Jauhri, A., et al. (2024). *The Llama 3 herd of models.* [Preprint] arXiv: https://arxiv.org/abs/2407.21783
- Kokolis, A., Kuchnik, M., Hoffman, J., et al. (2024). *Revisiting reliability in large-scale machine learning research clusters.* [Preprint] arXiv: https://arxiv.org/abs/2410.21680
- Alvarez, E., Almog, O., Chung, E., et al. (24 June 2025). *Introducing NVFP4 for efficient and accurate low-precision inference.* NVIDIA, vendor blog: https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/
- Leviathan, Y., Kalman, M., & Matias, Y. (2023). *Fast inference from transformers via speculative decoding.* ICML 2023: https://arxiv.org/abs/2211.17192
- DeepSeek-AI (2024). *DeepSeek-V3 technical report.* [Preprint] arXiv: https://arxiv.org/abs/2412.19437
- Arya, M., Bari, A., Parayil, A., et al. (16 October 2026). *Understanding KV residency in production-scale agentic LLM workloads.* [Preprint] arXiv: https://arxiv.org/abs/2610.22863

Kwon et al. (2023), Liu et al. (2024), Kim and Mauborgne (1997) and the memory-market sources are listed on the [strategy page](case-kuantillion-memory-practice.md#where-this-comes-from).

The application of all of these to a lab's plan is argued, not measured.
