---
title: Short for everyone: planning capacity through the memory shortage, 2027–28
seoTitle: Short for everyone: capacity planning through the 2027–28 memory shortage
short: If memory stays short through 2028, as its makers say, more money buys a place in line, not more supply. What a cloud provider and an AI lab can still do, and what to decide before the shortage decides it.
description: CPP Publication 1. How capacity planners at cloud providers, AI labs and smaller buyers can plan through the 2027–28 memory shortage, from public sources.
kind: publication
order: 1
cadence: all
altitude: all
levels: all
seed: 4, 5, 6.1, 6.2, 6.4, 6.5, 9.2, 9.3, 11, 13
author: Guillermo Martinez
reviewers:
---

## At a glance

This publication is about two kinds of chip inside every server. *Memory* is the fast working space a server uses while it runs programs; it is wiped when the power goes off. *Flash* is the kind of chip that keeps data when the power is off. It sits in the drives that store data. Flash is slower than memory, and far faster than spinning hard drives. The industry name for memory is DRAM. One kind, high-bandwidth memory (HBM), is stacked in towers beside each AI chip, or accelerator, so the chip can read it very fast. HBM is made in the same factories as other DRAM, so the two compete for the same output. The industry name for flash is NAND. Here *memory* means DRAM, HBM included, and *flash* means NAND.

Memory makers say memory will stay short through 2027 and 2028. One forecaster's base case has prices turning in early 2028. Flash and hard drives are tight beside it, by the makers' account. This publication plans for the makers' case, and says what to do if the forecasters are right.

In most shortages a buyer can pay more. In this one, much of the supply is pledged for years: promised to named buyers under multi-year contracts. More money buys a better place in line, not more memory this year.

**In one minute** [argued]:

- If memory stays short, paying more moves you up the line. It doesn't add supply this year.
- So the plan turns inward: measure, reclaim, and decide in the open who goes short.
- Do first what pays in any market. Treat long agreements and far-off orders as bets, with exit dates.
- If you lead, five decisions are yours to sign before the peak. Go to [the five decisions](#five-decisions).

The [ten findings](#ten-findings) follow the figure.

![Two rows show one queue of six buyers and a fixed block of this year's memory supply, already pledged. Before you pay more, you wait in fifth place. After, you stand second and buyer C waits. The supply is the same size in both rows.](figures/case4-place-in-line.svg)

*Schematic.* Paying more moves you up the line. The supply behind the line stays the same size this year.

The publication follows one fictional cloud provider, Kuantillion Cloud, and its largest AI customer, Velloran Labs. Both are composites built on the public record of 2025–26.

### Ten findings

Each finding is the practice's judgment [argued], except where it names a source.

1. **Money moves share, not supply.** In 2026, customers reportedly offered to fund a memory maker's production lines. One source said available capacity was "essentially zero right now" (Tom's Hardware, citing Reuters, May 2026). Paying more reorders the queue; it doesn't lengthen it.
2. **Much of the answer is already installed.** Published fleet studies find memory stranded, idle or cold at scale. Stranded memory is installed but can't be used, because the server's processors are already full. Cold memory holds data that is rarely touched. One offloading system, which moves cold data out of ordinary memory into cheaper places, saved "20-32% of the total memory" across millions of servers (Weiner et al., 2022). Those are one operator's numbers; measure your own.
3. **Re-baseline before you reach for reserves.** The annual plan's curves belong to a world that ended. Restart from a dated snapshot, and give every reserve an owner and a size first. A reserve here is hardware held back for failures and launches, not money.
4. **Govern the scarce dimension in one place.** One ranked list and one [forum](/glossary/#term-forum), the body that owns the list and the [cut line](/glossary/#term-cut-line), decide who gets memory. The cut line is the point on the list where supply runs out. Efficiency counts as supply, booked like an order.
5. **Decide who goes short before the night it happens.** Set a floor for each kind of demand: the least it is promised in a shortage. Floors for cloud customers, the company's own AI and its research belong in the annual plan. Above the floors, rank in the open.
6. **Degrade on purpose.** Memory a service can give back on cue is supply for a bad night. Plan it, test it, book it and watch it.
7. **Flash is the second short part, and the memory plan spends it.** Every lever that moves rarely used data out of memory puts it on flash. Plan flash in two classes and three budgets, not one number in terabytes (TB). The classes are cheap bulk drives and drives built for heavy writing. The budgets are space, read-and-write speed, and wear.
8. **The forecasts that seem to conflict measure different things.** Forecasters see flash prices and total bits loosening in 2027. Makers report allocation sold: the share of output each buyer gets is already assigned. The largest buyers can face cheap flash in the market and none of the drive they qualified. Qualifying a drive means testing and approving it in a server design. A drive on the market counts as supply only if it matches that approved spec.
9. **From the lab's seat, plan on the range, not the contract date.** A fill rate, the share of what was ordered that arrived on time, can mislead. On the whole contract it hides the fill on what is still to come. And a falling cost per token, the unit AI work is priced in, can mean the shortage is biting, not that anything improved.
10. **Sort every move by regret.** Measuring, governing and reclaiming pay in any market. Long price floors in supply agreements are bets. So is hardware ordered for 2028 that adds a new memory tier: a cheaper, slower layer of memory beside the main memory. Size them like bets.

Every judgment is marked [argued]. Tell the practice where it gets your fleet wrong.

## Who this is for

- **Capacity planners** at cloud providers, AI labs, and any company that buys servers: the moves, the ledgers and the forum.
- **Finance leads:** what a slipped tranche costs, where the prepayment sits, and why cost per token misleads in a shortfall. For a provider: what a price floor costs at the exit, when the shortage ends.
- **Infrastructure and ML engineers:** which levers free memory, what each spends instead, and [what can land by which quarter](case-kuantillion-memory-practice.md#engineering-out-of-it-by-quarter).
- **Service and product owners:** what you will be asked to give back, what you keep, and what stays off limits.
- **Data center operations:** which levers need hands, and why drives are sanitized before memory is pulled. See [the work on the floor](case-kuantillion-memory-practice.md#the-work-on-the-floor).
- **Leaders:** the [five decisions](#five-decisions) to sign before the shortage peaks.
- **Smaller buyers,** who buy after the largest or rent their capacity: [section 8](#8-if-you-are-not-the-largest-buyer).

*CPP Publication 1, version 1.0, locked 13 December 2026, from The Capacity Planning Practice (CPP). Open and non-commercial. Its facts come from the practice's seed paper, The Coefficient Is an Agreement, and public, dated sources. A bare "Section 5.3" points into that paper. Its judgments are marked [argued], meaning reasoned, not measured. Its worked numbers are invented and say so. It describes no company's internal practice. The author writes in a personal capacity, and the views are his own.*

Each section links to the full case pages for the detail, the sources and the worked examples. The site's [glossary](/glossary/) defines the practice's terms, such as forum, fulfillment and shadow price.

**Read next:** the [case page](case-kuantillion-memory.md), about ten minutes. Then the [strategy page](case-kuantillion-memory-practice.md), about four hours, or [the lab's seat](case-kuantillion-memory-lab.md), about twenty-five minutes.

## 1. What the public record says

By December 2026 the record agrees on 2027 for memory. It splits on 2028, and on flash. Each line here is public and dated; the sources are at the end.

![A timeline from late 2026 to the end of 2028. The makers say memory stays short through 2027 and 2028, with no balance in sight. One forecaster has price rises narrowing through 2027. Its base case has prices declining from the first quarter of 2028; its bear case, from the fourth quarter of 2027. New plants start from 2027 to 2028, and one is not in full production until 2030.](figures/case4-two-readings-2028.svg)

*Public record, December 2026.* The makers describe supply against demand. The forecaster forecasts a contract price, agreed in advance for regular deliveries. Both can be true in one quarter.

**Memory.**

- **The makers say short through 2028.** In September 2026, Micron expected conditions "much tighter in calendar 2027 and 2028 than they were in 2026." It added: "we do not have line of sight to when supply and demand will return to balance." In July, SK hynix's chief executive called 2027 "the worst year in the industry's history from the supply perspective" (via Tom's Hardware).
- **New plants arrive slowly.** New memory fabs, the chip factories, start production from 2027 to 2028, and one won't be in full production until 2030 (IEEE Spectrum, February 2026).
- **Supply is pledged for years.** Newer agreements "increasingly run for three to five years," with price formulas or floors and prepayments (The Korea Herald, August 2026, citing a bank's analysis). A price floor is the least the buyer pays, however far the market falls. Some add [take-or-pay](/glossary/#term-take-or-pay) terms, owed whether used or not, the paper reports.
- **Memory now moves budgets.** One analyst firm put memory at "roughly 30% of total hyperscaler capex in calendar year 2026," up from about 8% in 2023 and 2024 (SemiAnalysis estimate, via Tom's Hardware, April 2026). Hyperscalers are the largest cloud providers; capex is money spent on equipment. One provider attributed about $25 billion of its budget to memory and other components (Tom's Hardware, May 2026).
- **Cloud capacity is sold forward.** One large provider's chief executive called 2026 capacity sold out and 2027 largely sold. He said he doesn't expect the memory shortage to end in 2027 (podcast, October 2026, as reported by Hans India).
- **One forecaster sees a turn.** In November 2026, TrendForce's base case had conventional DRAM contract prices "declining across all product categories beginning in 1Q28." Its bear case starts the fall in the fourth quarter of 2027.

**Flash and disk.**

- **Forecast: prices down.** On 19 November 2026, TrendForce forecast flash contract prices down "0–5% QoQ in 1Q27," with bit supply up 25–30% in 2027. QoQ means quarter on quarter. Bit supply is the total storage the makers produce, counted in bits.
- **Makers: supply constrained.** Micron expected flash to "remain supply constrained in both years," 2027 and 2028. Another maker reported over half of its 2028 production under long agreements (Blocks & Files, November 2026).
- **Large flash drives: long waits.** In October 2026, one distributor quoted 26 to 36 weeks or more for large enterprise flash drives, with supply reportedly allocated to the largest providers.
- **Disk: no way out.** In July 2026, one hard-drive maker said "the vast majority of our nearline exabytes are now allocated into calendar 2028" (via Tom's Hardware). Nearline drives are the bulk hard drives that data centers buy. Storage and memory are counted in bytes: a terabyte (TB) is a thousand gigabytes (GB), a petabyte (PB) a thousand TB, and an exabyte a thousand PB.

**The labs.**

- **One lab commits years ahead of revenue.** Reporting on one lab's filing in late 2026 showed purchase commitments and leases many times its yearly revenue. Most are owed whatever happens. Its customers' contracts often let them cut their use with little notice (Fortune, October 2026; The Register, November 2026).
- **One lab has gone to a memory maker directly.** In June 2026 a frontier lab signed a multi-year supply agreement with a memory maker (The Next Web).
- **Deliveries slip.** Data centers being built for another lab reportedly moved from 2027 to 2028, for want of labor and materials (Tom's Hardware, citing Bloomberg, December 2025).

## 2. Why a memory shortage is different

Many planners have just lived through an accelerator shortage. This one behaves differently, in ways that change the plan [argued]:

| | An accelerator shortage | A memory shortage |
|---|---|---|
| **Who feels it** | The AI fleet | Every server, plus network gear, PCs, phones and cars |
| **How it shows** | A named order is late | A server is late because one part inside it is |
| **The unit** | Whole devices | GB, spread across every machine |
| **How a shortfall fails** | Work queues, or runs slower | A hard edge: out-of-memory kills, or a server that can't be built |
| **Slack in the fleet** | Watched closely | Often large, and seldom watched |
| **Second life** | Older chips keep working | A module is a standard part, and can be harvested |

*A module* is a small board of memory chips that plugs into a server. *Out-of-memory kills* stop a program when the memory it needs isn't there. [*Harvesting*](/glossary/#term-harvest) pulls parts from retiring servers for reuse.

Two points matter most. First, a memory shortage stalls services that never thought of themselves as memory-bound, because a server ships only when every part does. Second, much of the answer is already in the fleet. One study of memory pooling, sharing memory across servers, found "up to 25% of DRAM" stranded as cores fill (Li et al., 2023).

The SRE book's second edition asks three questions of any supply: its fungibility, its lead time and its elasticity (Gordon, Kirby, Hixson et al., 2026). Fungibility is whether one unit can stand in for another. Lead time is how long an order takes to arrive. Elasticity is how fast supply grows when demand does. In this shortage memory's lead time is long, and it has little elasticity or fungibility where it matters. A module on a shelf helps only if it matches the spec the server was tested with. Only the fleet stretches fast [argued].

## 3. The provider's answer: five moves

*From [the strategy page](case-kuantillion-memory-practice.md#the-response-in-five-moves).*

Before the moves, two steps [argued]. **Re-baseline the plan:** restart from a dated snapshot of what is installed, used and confirmed, and re-fit the curves to used memory (seed paper, Section 5.3). **Re-check the safeguards:** every reserve, buffer and spare pool needs an owner and a size before anyone reaches for it. Read capacity kept back for rebuilding failed drives, and redundancy for durable data, are not supply.

Then five moves [argued]:

1. **Measure the memory you hold.** Service by service, at the peak that matters, not the average. Separate what a service holds, what it uses and what it could give back.
2. **Govern the scarce dimension.** One forum and one fulfillment ledger, with an owner and a date for every gap. They are the seed paper's mechanisms 10 and 5. A fulfillment ledger lists every gap between what was asked for and what supply has confirmed, each with an owner and a date. Efficiency counts as supply.
3. **Secure what supply you can.** Read every agreement as a liability as well as an asset: its floor, its band, its prepayment and its push-out rights. A floor here is the lowest price the agreement lets you pay. A band is a floor and a ceiling on price. A push-out right lets you delay a delivery. Count memory in retiring servers as supply, dated by the technician hours and drains it takes to pull it. A drain moves the work off a server before it is opened.
4. **Free memory in the fleet.** Compress cold pages, the memory a program rarely touches. Offload them to flash, under a cap. Claw back unused grants, memory a team was given but doesn't use, onto a shelf for re-granting. Catch memory regressions, releases that use more memory, before they spend the supply.
5. **Shape demand, and degrade on purpose.** Price memory-rich shapes toward their shadow price, and make lean shapes easy. A shape is the mix of processors and memory a customer rents. A shadow price is what one more GB is worth to the plan: the cost of the cheapest lever still needed to close the gap. Decide in advance what gives when memory can't be had.

**A worked lever ladder** (invented and illustrative). List each way to free a GB, cheapest first. Service X, the seed paper's shared document store, is short 480 GB. Reclaim frees 180 GB at $1 per GB a year. Compression frees 400 GB at $4. Together they free 580 GB, so the last lever X needs is compression. Its shadow price is $4 per GB a year, not the spot price of $30 a GB, the price for whatever is for sale today. See [what changes in the numbers](case-kuantillion-memory-practice.md#what-changes-in-the-numbers).

**What each lever spends.** Freeing memory always spends something else [argued]:

| Lever | What it spends instead |
|---|---|
| Compress cold pages in memory | CPU; no flash, while the compressed pool is capped |
| Offload cold memory to flash | Flash writes, and reads back at the service's priority |
| Shrink a cache | A read on every new miss |
| Move an AI cache to flash | The most flash endurance of any lever |

*Endurance* is how many times flash can be rewritten before it wears out.

The strategy page turns the moves into [thirteen tools](case-kuantillion-memory-practice.md#making-efficiency-the-real-supply). Three carry the most weight [argued]:

- **Post a standing price for freed memory.** A team that frees a GB should know what it is worth, at the shadow price, before it starts. Pay it in memory: for example, the team keeps half of what it frees.
- **Lend memory with a recall date.** Idle memory can be lent, if the borrower knows what comes back, how fast and with what notice.
- **Claw back unused memory automatically.** Grants held above peak use past a stated window return to a shelf, where the forum can re-grant them. The holder gets notice and a right of recall. Reserves and recorded peaks are exempt.

**Why these three: they change what pays** [argued]. While a release may not come back, holding memory is every team's safe move. All that holding deepens the shortage. A posted price rewards the release. A recall date makes it safe. A claw-back makes holding cost something. And rank by measured use, never by the size of the ask: rules that reward bigger asks get bigger asks (seed paper, Section 9.3). The strategy page works through [the game underneath](case-kuantillion-memory-practice.md#the-game-underneath-prices-queues-and-honest-asks).

**What paying more buys.** More money moves share between buyers this year. It adds supply only years out, when prices may be falling. So size funded capacity, such as a share in a new fab line, as a bet (seed paper, Section 6.5) [argued].

## 4. Who goes short

*From [inside Kuantillion](case-kuantillion-memory-practice.md#inside-kuantillion-cloud-customers-and-ai-competing-for-the-same-memory).*

A provider that sells cloud and builds AI faces the hardest version. Four kinds of demand draw on the same memory: cloud customers under contract, cloud growth on demand, its own AI serving users, and its own research and training [argued].

Public statements show the trade is made, though no provider publishes how. In 2026, one provider's chief executive said compute for the AI frontier comes first. Another's finance chief described its cloud growth guidance as a guide to allocated capacity. The strategy page lists those statements with their dates.

The practice's answer is a set of rules made before the shortage peaks [argued]:

- **One ranked list, with floors.** Set a floor for each kind of demand in the annual plan. If that plan is already signed, set the floors at the re-baseline. Rank everything above the floors in one forum. If supply falls below the floors, re-date contracts first, then re-set the floors on the record.
- **Price internal demand at what it displaces.** Charge the company's own AI the revenue its memory would have earned from customers. That is the shadow price once the levers run out; until then, it is the last lever's cost.
- **State the cost of every order.** Every choice forgoes something. Write down what, in revenue or in time, before choosing.
- **Sell only what supply has committed.** Sell firm only what has a dated commit behind it. Tell customers which capacity is firm, before a stockout tells them.
- **Tie the revenue guide to the allocation.** Finance and planning work from one allocation table. When the forum moves memory between kinds of demand, the guide moves with it.
- **Revisit each quarter.** The right order in a shortage is rarely the right order after it.

**A worked quarter** (invented and illustrative, and not sized to any fleet). Kuantillion's suppliers confirm 100 PB of new server memory. Its four kinds of demand ask for 130 PB: contracts 40, AI serving 30, research 35 and cloud growth 25. Their floors are 40, 20, 5 and 0, which is 65 PB. The forum ranks the other 35. Cloud revenue is put at an invented $40 million per PB per quarter.

| Order | Who bends | What it forgoes (invented figures) |
|---|---|---|
| Research first | Cloud growth gets nothing above its floor | 25 PB of cloud growth, about $1 billion a quarter; 5 PB of research |
| Cloud growth first | Research falls to its floor, plus spare capacity | 30 PB of research: a later model |
| Everyone bends | Serving uses its own levers; research waits partly | 5 PB of growth, 21 PB of research, 4 PB of serving |

Order 1's figure is one quarter's. A customer turned away may sign elsewhere for years. None of the three is right in general. The forum logs each cost, a named executive chooses, and the choice is revisited next quarter [argued]. What goes wrong is choosing without the numbers. The full example is [on the strategy page](case-kuantillion-memory-practice.md#the-example-one-quarter-three-orders).

**How the cut is made matters as much as the cut** [argued]. People commit to a decision they dislike when they believe the process was fair (Kim and Mauborgne, 1997). So brief every team the same way, give each ranking its reasons, and let a team appeal. Tell a team it lost before the log does. Report who lent and freed memory, by name. The strategy page has the rest, in [the people who carry it](case-kuantillion-memory-practice.md#the-people-who-carry-it).

## 5. Degrade on purpose

*From [degrade on purpose](case-kuantillion-memory-practice.md#degrade-on-purpose).*

The SRE book's second edition gives the planning reason. The chapter models demand in layers, from product metrics down to infrastructure use. When supply falls short of the unconstrained forecast, that layering shows the trade-offs: "which noncritical features to degrade or what traffic to shed" (Gordon, Kirby, Hixson et al., 2026).

In normal years graceful degradation is an emergency brake. In a memory shortage it is also supply [argued]. Memory a service can give back on cue covers a stockout, a lost region or an attack at the peak. So:

- **List who gives memory back first,** and in what order, before it is needed.
- **Test it.** A degradation that has never run is a hope, not supply.
- **Book it.** Count tested give-back as contingency, beside the reserves. It is still memory in use, so no plan may spend it in advance.
- **Watch it.** Track how much each service can give back, each week.
- **Say who declares it.** The forum declares each stage. Past the internal service level, tell customers before they find out.

See [degrade on purpose](case-kuantillion-memory-practice.md#degrade-on-purpose) for the stages and the order.

## 6. Flash: the same problems, harder

*From [flash in 2027–28](case-kuantillion-memory-practice.md#flash-in-2027-28-the-same-problems-harder).*

Picture a customer in front of you, and a flash pool that reads zero. Nothing above you helps this quarter: the agreements are signed and the allocation is set. What is left is below you: the fleet, the contracts already held, and the levers not yet spent [argued].

Flash is harder in 2027–28 for three reasons [argued]:

1. **The memory plan now spends flash.** Each lever that moves cold memory down lands on flash. Each lever that shrinks a cache sends its misses there.
2. **The record splits.** The forecast is about price and total bits. The makers' statements are about who holds the allocation. Both can be true in one quarter.
3. **Each lever falls just short.** Supply confirms 90%, not 60%. No single gap forces a decision. Together they leave a customer waiting.

**Three budgets, two classes.** A drive has space, reads and writes, and endurance. The memory levers spend all three, and a pool can show free TB with no endurance left [argued]. So plan flash in at least two classes: a capacity class, cheap per TB and low in endurance, and a write class rated for churn. The memory levers mostly need the second.

**A worked quarter** (invented and illustrative, in PB, and not sized to any fleet). Agreements confirm 90 to 95% of the flash ordered. The order ran above the annual plan, so that is 98% of the plan. The fleet is still 440 PB short of 4,600. The plan never saw 700 PB of demand: 400 from the memory response, and 300 of cold data that couldn't get disk.

| | Capacity class | Write class | Total |
|---|---|---|---|
| Demand in the annual plan | 2,450 | 1,450 | 3,900 |
| Demand added since the plan | 300 | 400 | 700 |
| Supply confirmed, plus harvest, reclaim and deferral | 2,650 | 1,510 | 4,160 |
| **Shortfall** | **100** | **340** | **440** |

The write class is short 18%; the capacity class under 4%. Four levers free 300 of the 340 PB. No lever frees the last 40 PB this quarter. Its price is what the waiting demand forgoes. It goes on the ledger with an owner and a date [argued].

**Endurance is a stock you spend.** For example, invented: a drive rated for one write a day over five years, written three times a day, wears out in 20 months. A cache tier of 240 PB then needs 144 PB of replacements a year, not 48. No forecast in TB will show that [argued].

**The first hour** when flash reads zero [argued]:

- Name the class, the site and the budget that is at zero.
- Look down: stock above the spares floor, harvested drives close to clearing erasure and test, stranded flash in the same site, capacity out on loan.
- Pause new offload and cache-shrink rollouts into that pool.
- Leave alone the rebuild floor (the space kept for rebuilding failed drives), the spares pool and redundancy for durable data.
- Give the customer a true answer: a substitute now, a date, or a no.

## 7. The lab's seat

*From [the lab's seat](case-kuantillion-memory-lab.md).*

Velloran Labs is this publication's fictional AI lab. It holds a multi-year contract for hundreds of thousands of accelerators. Each arrives with its memory, the HBM, already stacked beside the chip. Each host, the server it sits in, needs memory and flash of its own. When memory is short, delivery slips, even though the contract holds [argued].

**The planner: plan on the range.** A fill rate on the whole contract hides the fill on what is still due. In the worked example (invented), the lab runs 240,000 accelerators and is due 160,000 more by mid-2027. At 70% of the 400,000 total, only 40,000 of those arrive. That is 25% of the tranche still due. Ask for each quarter as a range with odds, by cluster, with memory per chip and flash by class [argued].

**The run's date is a declaration.** A training run's date rests on the work it needs, the accelerators it gets, and its goodput, the share of scheduled time that ends as saved progress. In the example (invented), delivery moves the date by 80 days and a goodput fall of 0.1 adds 25 more. Publish the likely date with the range beside it [argued].

**Finance: the shortage shows up as time, not cost** (invented and illustrative):

| Delivered by mid-2027 | 100% | 85% | 70% |
|---|---|---|---|
| Cash paid in 2027, $ million | 7,500 | 7,005 | 6,060 |
| Prepayment not yet earned back in December, $ million | 0 | 55 | 160 |
| All compute per million tokens, at the mid-2027 run rate | $1.00 | $0.85 | $0.70 |

At 70% the lab pays $1,440 million less, if billing follows acceptance, and its cost per token falls 30%. Nothing got more efficient: training and research shrank. So report three figures together: cost per token, days added to the run, and accelerators for research [argued].

![Three small bar charts for deliveries of 100%, 85% and 70% by mid-2027. Cost per million tokens falls from $1.00 to $0.85 to $0.70. Days on the training run rise from 120 to 138 to 200. Training accelerators fall from 150,000 to 130,000 to 90,000. Illustrative.](figures/case4-cheaper-per-token.svg)

*Illustrative.* Cost per token falls 30% at the 70% fill, because training and research shrank. Read it beside days on the run and training accelerators.

**What a bridge costs.** Renting 60,000 accelerators elsewhere for the second half, at an invented $40,000 a year, costs $1,200 million. A run can't span two clouds. So the bridge carries serving, and frees chips beside the run. The same capacity under contract would have cost $600 million. That premium is $7.5 million for each of the 80 days. The whole $1,200 million fits inside the $1,440 million left unspent. Set the premium against what those days are worth to the roadmap [argued].

**The engineers: some levers save memory, and some spend it.** Quantization stores a model's numbers in fewer bits, and saves memory. So do smaller context windows, the amount of text a model holds at once, and compressing the KV cache, a model's working memory of each conversation. Some serving techniques spend memory to save compute. Sort the levers by what they spend. First check which binds: memory on each chip, or the count of chips. A lever that saves compute frees whole chips, memory included [argued].

**Where the two seats collide.** Each collision is a contract term to write down, not an incident to settle [argued]:

| Collision | A term that settles it |
|---|---|
| Delivery | A schedule by quarter with a fill rate, and a remedy below a stated fill |
| What "delivered" means | An acceptance test, with memory, flash and power; billing from acceptance |
| Who goes short | A written floor, and a sharing rule above it |
| The specification | Notice of any change in memory per chip, and a price step |
| Minimums and prepayment | Minimums that follow delivery; a prepayment credited first |
| The forecast | The lab's forecast goes to planning only, behind a wall |

The seed paper's claim that a [coefficient](/glossary/#term-coefficient), a planning ratio such as memory per chip, is an agreement (Section 5) applies here between a supplier and its largest customer.

**Read the full version.** [The lab's seat](case-kuantillion-memory-lab.md) works this through chair by chair: the planner, the finance lead and the engineers.

## 8. If you are not the largest buyer

*From [the strategy page](case-kuantillion-memory-practice.md#if-you-are-not-the-largest-buyer).*

Most readers aren't. The five moves still hold. The strategy page lists ten changes; five matter most [argued]:

- **Your allocation is someone else's remainder.** Ask your server maker what allocation it holds, and what share is yours in writing. If it won't say, ask for a ship date for each order line, and the part that holds up any late one.
- **A quote is not a price, and a contract may not be either.** Read the re-pricing clause before you sign. Budget a range. When quotes hold for longer again, the sellers' market is ending.
- **Flexibility is your currency.** You can't offer volume. You can offer a firm forecast, early orders and a list of substitutes you accept.
- **The fleet you own matters more.** Keep equipment longer, as a dated bridge. Size memory to the workload, not to the catalog.
- **If you rent, the shortage arrives as a price rise, a quota or a stockout.** Reserved capacity has a lead time too. Reserve ahead of your peaks, at the size you measured. A discount commitment is a price term; check whether it reserves any capacity.

One thing runs the other way: your gap is small beside the market. If one missing part strands a whole server, price that part at what it strands. Spot supply may then be worth its premium [argued].

## 9. Decide under uncertainty

The makers and the forecasters disagree about 2028. Weigh the dates and the scope [argued]. Micron spoke on 30 September, before the order cuts TrendForce dates to the fourth quarter. The forecast is a contract price; the makers describe supply against demand. A price can fall from a record while allocation stays pledged. That disagreement is the planning problem. A plan that is right only if the shortage lasts two years is a bet, and should be sized like one (seed paper, Section 6.5).

**Sort the moves by regret** if prices fall from late 2027 [argued]:

| If the shortage ends early | Moves |
|---|---|
| Still pays | The ledger, the re-baseline, reclaim, claw-back, the regression gate, questioning the organic plan |
| Pays less | Bridges, harvest and re-population. Stop each on its date |
| A cost | Long agreements with floors, memory-tier hardware ordered for 2028, capacity funded for 2029 |

The organic plan forecasts growth with no named project behind it: more users, more data. The regression gate blocks releases that use more memory. Re-population puts harvested memory back into servers.

Start the first row at once. Size the last row as a bet. To size it, cost each price floor if prices halve, per agreement and per year. The strategy page lists [six finance questions for the exit](case-kuantillion-memory-practice.md#when-it-ends) [argued].

**Can engineering get you out?** Partly, and on a date [argued]. Settings land this quarter. Releases land by mid-year. New tiers and server designs land in 2028. In the strategy page's worked year (invented), engineering frees 12 PB of the first quarter's 30 PB gap. By year end it has closed two-thirds. So in early 2027 you mostly operate through: the ranked list, bridges and planned degradation.

Engineering can also overshoot. A project started for the shortage can land after it, and leave hardware bought at the peak. Start a project only if it lands, and pays back, before the earliest dated turn. Otherwise size it as a bet, stage its spending, and write its unwind first. See [engineering out of it, by quarter](case-kuantillion-memory-practice.md#engineering-out-of-it-by-quarter).

**Write the exit triggers now.** Watch the signposts: contract price rises stopping, server shipment growth slowing, makers' inventory days rising (how many days of sales they hold in stock), and released allocation finding no taker. Narrowing alone is not the signal: the forecaster's base case has rises narrowing all through 2027. For each, write what you will do when it trips, such as stopping new price floors. A trigger written during the shortage is a plan; one written after is hindsight [argued]. The strategy page's [weekly dashboard](case-kuantillion-memory-practice.md#what-to-watch-each-week) lists fifteen lines to watch.

## 10. What to do first

*All of this is the practice's judgment* [argued].

**This week:**

- Take a dated snapshot of memory and flash: installed, used, held and confirmed.
- Open a fulfillment ledger, and put every gap on it with an owner and a date.
- Name the forum, its chair, and the executive who signs overrides.
- Announce a hold on new memory grants, and say when it ends.

**This month:**

- Set the floors for each kind of demand, and write down what each order forgoes.
- Post a standing price for freed memory.
- Make every memory lever declare the flash it spends, by class and budget.
- Test one degradation, end to end.

**This quarter:**

- Read every memory and flash agreement for its floor, band, prepayment and push-out rights. Note what the maker owes you if it fills short.
- Start qualifying a second flash source for the class most likely to run out. Qualifying means testing and approving its drives in your servers.
- Sort every move by regret, and give each bet an exit date.

**Run it as one program** [argued]. The forum decides, the ledger records, and engineering frees memory. Someone has to keep the three in step. Name one program lead, with a one-page charter: the goal in GB and dates, who decides what, and when the program ends. Keep one dated plan across teams, one log of risks and hand-offs, and one status page a week. The strategy page shows [how to run it as a program](case-kuantillion-memory-practice.md#running-the-response-as-a-program).

**If you sit in a lab:** ask for deliveries by quarter as a range with odds. Write the 70% row's choices down before it happens. And report cost per token beside days on the run.

**If you buy after the largest, or rent:** ask your supplier for a ship date for each order line. List the substitutes you accept. Reserve your measured peaks before the provider's window closes.

### Five decisions for a leader to sign before the peak {#five-decisions}

1. The floor for each kind of demand, and the order above the floors.
2. The named executive who may override the list, on the record.
3. Where freed memory lands, agreed before anyone frees any.
4. The size of each bet: long agreements, prepayments and funded capacity, each with an exit trigger and its cost if prices halve.
5. What degrades first, in stages, agreed with product owners.

**After you sign** [argued]. Sign them in that order: a bet is sized against demand you have already ranked. Each quarter, ask for three ratios. They are supply confirmed against ordered, efficiency landed against planned, and give-back tested against declared. Tell the board, customers and investors the same facts, at different depths. Then leave the ranking above the floors to the forum. The strategy page sets this out in [leading through it](case-kuantillion-memory-practice.md#leading-through-it-decisions-in-order).

## 11. Where the evidence runs out

The practice marks what it doesn't know [argued]:

- **No provider publishes its allocation mechanism:** who decides, on what data, and how often.
- **No forecast publishes flash availability by class and buyer.** Prices and total bits are not the same as what arrives.
- **Nobody has published how to price days on a training run,** or how large a lab's research floor should be in a shortage.
- **No public source shows a customer directing its own memory supply into a provider's servers.**

The full list is in [where we're unsure](case-kuantillion-memory-practice.md#where-were-unsure). Each is an open question for the practice's discussions.

**Read next:** the [case page](case-kuantillion-memory.md), about ten minutes. It adds the scenario, the evidence labels and the exercises.

## How this was made

This publication condenses Case 4 of The Capacity Planning Practice: the [case page](case-kuantillion-memory.md), and its two answer pages, [the strategy](case-kuantillion-memory-practice.md) and [the lab's seat](case-kuantillion-memory-lab.md). Those pages carry the full argument, every source, and the worked examples in detail. Where they differ from this summary, they govern; where they differ from the seed paper, the seed paper governs.

Case 4 was written from the seed paper and public sources in December 2026. No practitioner outside the practice has reviewed it yet. That is what the invitation below is for.

It went through nine rounds of review by AI models, each working apart from the drafting, for facts, sources and arithmetic. This publication had a tenth. An eleventh pass read all four pages in order, with AI readers in eleven seats. A twelfth asked how to engineer out of the shortage, quarter by quarter. A thirteenth wove in four layers: the people under pressure, the market and its game, running it as a program, and the executive's order of decisions. A fourteenth added the figures. A fifteenth re-checked the arithmetic, and a sample of quotations at their sources.

Kuantillion Cloud and Velloran Labs are fictional composites. Their figures are rounded and adjusted for illustration, and the case makes no claim about how any real company plans or allocates.

**Version.** 1.0, locked 13 December 2026: first publication.

**On whose work this builds.** Hixson and Guliani's 2015 article and both editions of the SRE book, as the tribute at the top says. The seed paper's mechanisms. The capacity planning chapter of the SRE book's second edition and its fifteen authors. The teams who published the fleet studies cited here on memory offloading, pooling and reuse. And the reporters and analysts whose dated work makes a public record possible. The strategy page names them in full.

**Challenge it.** Every judgment past the paper is marked [argued]. Challenge a number, add a source, or tell the practice where it gets your fleet wrong. Corrections go through a thread in The Commons. After 13 December 2026 its first author doesn't extend it; another editor handles changes.

## Sources

*The seed paper:*
- Martinez, G. (2026). *The Coefficient Is an Agreement*, v7.9.1. The Capacity Planning Practice. DOI: https://doi.org/10.5281/zenodo.24757463

*Capacity planning and fleet studies:*
- Hixson, D., & Guliani, K. (2015). Capacity planning. *USENIX ;login:*, 40(1), February 2015: https://www.usenix.org/publications/login/feb15/capacity-planning
- Beyer, B., Jones, C., Petoff, J., & Murphy, N. R. (eds.) (2016). *Site Reliability Engineering: How Google Runs Production Systems.* O'Reilly Media: https://sre.google/sre-book/table-of-contents/
- Gordon, A., Kirby, C., Hixson, D., Ephemera, D., Szczerba, F., McCarthy, J., Poskaitis, K., Soda, N., Whitaker, R., Schaevitz, S., Ventuleth, S., Yan, S., Melo, T., & Voß, T., with Quinito, C. (2026). *Capacity planning.* Chapter 15 in Beyer, B., Jones, C., Leng, C., Huska, D., Petoff, J., & Murphy, N. R. (eds.), Site Reliability Engineering, 2nd ed. O'Reilly Media. ISBN 9798341607675: https://www.oreilly.com/library/view/site-reliability-engineering/9798341607675/ch15.html
  - Quoted briefly, in quotation marks and credited where used, for commentary and teaching. Copyright stays with its holders. Its authors, editors and publisher did not review or endorse this publication.
- Weiner, J., et al. (2022). *TMO: Transparent memory offloading in datacenters.* ASPLOS '22: https://www.pdl.cmu.edu/PDL-FTP/NVM/tmo_asplos22_abs.shtml
- Li, H., et al. (2023). *Pond: CXL-based memory pooling systems for cloud platforms.* ASPLOS '23: https://arxiv.org/abs/2203.00241

*People under pressure:*
- Kim, W. C., & Mauborgne, R. (1997; reprinted January 2003). *Fair process: managing in the knowledge economy.* Harvard Business Review: https://hbr.org/2003/01/fair-process-managing-in-the-knowledge-economy

*Memory market:*
- Micron Technology (30 September 2026). *Fiscal Q4 2026 prepared remarks.* Provider statement: https://s25.q4cdn.com/621799436/files/doc_financials/2026/q4/Q4-FY26-Prepared-Remarks.pdf
- Roach, J. (11 July 2026). *SK hynix says 2027 will be the worst year for memory shortage.* Tom's Hardware, quoting Reuters: https://www.tomshardware.com/pc-components/dram/sk-hynix-says-2027-will-be-the-worst-year-for-memory-shortage-forecasts-crunch-to-last-until-2030-ceo-shares-grim-outlook-on-the-day-sk-hynix-gets-listed-on-nasdaq
- Moore, S. K. (10 February 2026). *How and when the memory chip shortage will end.* IEEE Spectrum: https://spectrum.ieee.org/dram-shortage
- Jo, H. (12 August 2026). *AI rewrites the rules of memory chip sales.* The Korea Herald: https://www.koreaherald.com/article/10839027
- James, L. (3 April 2026). *Memory will consume 30% of hyperscaler AI data center spending this year.* Tom's Hardware, reporting a SemiAnalysis estimate: https://www.tomshardware.com/tech-industry/memory-will-consume-30-percent-of-hyperscaler-spending-this-year
- James, L. (1 May 2026). *Microsoft attributed $25 billion of its record AI budget to memory chip costs.* Tom's Hardware: https://www.tomshardware.com/tech-industry/big-tech/microsoft-attributed-25-billion-of-its-record-ai-budget-to-memory-chip-costs
- Hans India (24 October 2026). *AWS capacity sold out for 2026, much of 2027 already booked: Andy Jassy.* Reporting an a16z podcast of 23 October 2026: https://www.thehansindia.com/tech/aws-capacity-sold-out-for-2026-much-of-2027-already-booked-andy-jassy-1135371
- TrendForce (27 November 2026). *Limited demand visibility and growing supply chain caution heighten risk of DRAM contract price declines in 2028.* https://trendforce.com/presscenter/news/20261127-13327.html
- James, L. (8 May 2026). *SK hynix customers offer to buy its EUV machines and fund new fab lines as memory capacity hits zero.* Tom's Hardware, citing Reuters: https://www.tomshardware.com/tech-industry/sk-hynix-customers-offer-to-buy-its-euv-machines-and-fund-new-fab-lines-as-memory-capacity-hits-zero

*Flash and disk:*
- TrendForce (19 November 2026). *NAND Flash prices set to decline in 2027 as Chinese CSP order cuts outweigh North American demand growth.* https://www.trendforce.com/presscenter/news/20261119-13314.html
- Mellor, C. (2 November 2026). *Kioxia's SSD revenues explode.* Blocks & Files: https://www.blocksandfiles.com/flash/2026/11/02/kioxias-ssd-revenues-explode/5306907
- Fusion Worldwide (29 October 2026). Monthly market report for October 2026. Distributor's report: https://info.fusionww.com/blog/the-greensheet-october-2026
- Shilov, A. (29 July 2026). *Seagate to start qualifying record-setting 50TB HDDs in 2027 – most drives are sold out through 2028.* Tom's Hardware: https://www.tomshardware.com/pc-components/hdds/seagate-to-start-qualifying-record-setting-50tb-hdds-in-2027-most-drives-are-sold-out-through-2028

*The labs:*
- Herrera, S., & Kahn, J. (26 October 2026). *Anthropic's S-1 makes clear it's on the hook for billions in compute. Its customers can walk at any time.* Fortune: https://fortune.com/2026/10/26/anthropics-s-1-makes-clear-its-on-the-hook-for-billions-in-compute-its-customers-can-walk-at-any-time-2/
- Mann, T. (2 November 2026). *Anthropic's compute tab could top $1T as Q3 revenue nears $17B.* The Register, reporting an amended filing: https://www.theregister.com/ai-and_ml/2026/11/02/anthropics-compute-tab-could-top-1t-as-q3-revenue-nears-17b/5307089
- The Next Web (23 June 2026). *Micron and Anthropic sign a multi-year AI memory supply deal:* https://thenextweb.com/news/micron-and-anthropic-sign-a-multi-year-ai-memory-supply-deal
- Shilov, A. (12 December 2025). *Oracle reportedly delays several new OpenAI data centers because of shortages.* Tom's Hardware, citing Bloomberg: https://www.tomshardware.com/tech-industry/artificial-intelligence/oracle-reportedly-delays-several-new-openai-data-centers-because-of-shortages-tight-material-and-labor-supply-frustrate-expansion-plans-possibly-by-a-year-or-more

*Provider statements on the trade-off* are listed with their dates on [the strategy page](case-kuantillion-memory-practice.md#inside-kuantillion-cloud-customers-and-ai-competing-for-the-same-memory).
