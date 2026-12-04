---
title: Other names for infrastructure capacity planning
seoTitle: Other names for infrastructure capacity planning
short: The same discipline goes by many names: capacity management, GPU capacity planning, data center capacity planning, space and power planning, fulfillment, S&OP, capacity engineering. A map from each name to the part of the work it covers.
description: Capacity management, GPU, data center, cloud, space and power planning, fulfillment and capacity engineering: a map from each name to its part of the work.
kind: across
order: 23.5
cadence: all
altitude: all
levels: all
seed: 1, 3, 6.3, 9.1, 14
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and public writing. A map of names, not a ruling. If your team calls the work something else, add it in [The Commons](https://github.com/anacay/cpp/discussions/categories/the-commons).*

Infrastructure capacity planning goes by many names. Capacity management, GPU capacity planning, data center capacity planning, space and power planning, fulfillment and capacity engineering each name one part of the same work. That work is deciding how much computing, storage, network, power and building capacity to have, where and by when, and agreeing who pays for it. The table below maps each name to its part.

## One discipline, many names

People who do this work rarely call it the same thing. Some sit in infrastructure, some in finance, some in program management, some in site reliability. The work underneath is the same.

Two words cause most of the confusion. In service management and in SRE writing, capacity *management* is the whole job, and capacity *planning* is the part that looks ahead. One SRE article puts it this way: "Capacity management is the process of ensuring you have the appropriate amount of resources", while "capacity planning entails forecasting demand to guarantee resource supply in the future" (Quesada Torres and Colish, 2020). This practice uses "capacity planning" for the whole, because the hard decisions are the ones made ahead of time.

## The names, on the map

Each name below usually covers one part of the work [argued]. The table says which part, and where the guide covers it ([the map](the-map.md)). Where a name is used in public writing, the source is at the end.

| If you call it | It usually covers | Where it sits on the map | Start with |
|---|---|---|---|
| **Capacity management** | Often the umbrella: the whole practice, with planning as its forward-looking part | All of it | [The map](the-map.md) |
| **Capacity and performance management** | The IT service management practice: enough capacity, and good enough performance, for agreed service levels | Unit to portfolio; monthly and weekly | [The measuring loop](concept-measuring-loop.md) |
| **Infrastructure planning** | The whole planning function at a cloud or large fleet: forecasts, capacity models, supply | Envelope to region | [The map](the-map.md) |
| **Data center (data centre) capacity planning** | Buildings, halls, power and cooling, years ahead | Envelope and region; annual | [Supply layers and lead times](concept-supply-layers-and-lead-times.md) |
| **Space and power planning** | Megawatts and floor space, often for leased or colocated sites | Region; annual | [Buildings at AI density](note-buildings-at-ai-density.md) |
| **GPU or AI capacity planning** | Accelerators, power and the token as a demand driver | Envelope to unit; all cadences | [GPU and accelerator capacity planning](accelerators.md) |
| **Cloud capacity planning** | Quotas, reservations and commitments with a cloud provider | Portfolio and unit | [Settings](settings.md), [buying accelerator capacity](buying-accelerators.md) |
| **Compute, storage or network capacity planning** | One kind of resource: machines and their shapes, bytes, or links and ports | Region and portfolio | [Supply layers and lead times](concept-supply-layers-and-lead-times.md) |
| **Fleet management, fleet optimization** | The machine population: what to buy, where, and when to retire it | Envelope and region | [The annual plan](stage-annual.md) |
| **Fulfillment, cloud supply chain** | Getting ordered supply installed and turned up on time | Region; monthly and weekly | [Monthly: commit, fulfil, name the gap](stage-monthly.md) |
| **Capacity procurement** | Deciding what hardware to buy, and when | Envelope and region | [Commit points](concept-commit-points.md) |
| **Sales and operations planning (S&OP), integrated business planning (IBP)** | A recurring cycle that reconciles demand with supply and takes the gaps to an executive decision; IBP adds the financial and strategic plans | Quarterly and monthly; the forum | [Quarterly: forecast, declare, agree the coefficients](stage-quarterly.md) |
| **Sales and operations execution (S&OE)** | The weekly cycle that steers inside the plan | Weekly | [Weekly: steer, bridge, test before launch](stage-weekly.md) |
| **Demand forecasting, capacity forecasting** | Forecasts and launch declarations | Portfolio and launch | [Demand and declarations](concept-demand-and-declarations.md) |
| **Capacity engineering** | One service's resource needs per unit of load | Unit | [The coefficient](concept-the-coefficient.md) |
| **Capacity efficiency** | Lowering resource use per unit of work, and catching regressions | Unit | [The coefficient](concept-the-coefficient.md) |
| **Performance engineering, performance and capacity** | Measuring and modelling systems; one of the oldest communities of practice, from the mainframe era | Unit | [The coefficient](concept-the-coefficient.md) |
| **Resource management, quota management** | Quotas and allocation inside the fleet | Unit and portfolio | [Approval and allocation](concept-approval-and-allocation.md) |
| **Resource provisioning, right-sizing** | Giving one service the right amount now | Unit; weekly | [The measuring loop](concept-measuring-loop.md) |
| **Cloud cost management, FinOps** | The bill, its allocation and its optimization | Envelope, portfolio and unit | [Capacity planning and FinOps](finops.md) |

The seed paper's own sources show the same spread. One operator writes of "global capacity management" [2], another of "capacity engineering" [13]. The nesting of plans by horizon comes from hierarchical production planning in manufacturing [3].

## If you come from supply chain

Planners trained in supply chain will recognize the cycle. The seed paper calls its cadence "sales and operations planning for internal infrastructure" (Section 9.1) [23]. A common description of S&OP runs five steps: "data gathering, demand planning, supply planning, pre-meeting, and executive meeting" (Wikipedia, "Sales and operations planning"). Here is how they map, as this guide reads it [argued]:

| S&OP step | In this practice |
|---|---|
| Data gathering | The pre-filled intake: last year's ask beside its actual (Section 9.3) |
| Demand planning | Driver forecasts and staged declarations ([demand and declarations](concept-demand-and-declarations.md)) |
| Supply planning | The supply review: what supply can commit, where it can't, which risks moved (Section 9.1) |
| Pre-meeting | The baselines and the ranked list, walked up with the leaders of the biggest launches, who rank and trim (Section 9.1) |
| Executive meeting | The standing forum, which owns the cut line ([operating mechanisms](concept-operating-mechanisms.md)) |
| Beside it: S&OE | Weekly steering: bridges, brokered trades, the fulfillment ledger ([weekly](stage-weekly.md)) |

Two differences matter. S&OP is typically run monthly (Wikipedia, above). Capacity planning nests its cycles by lead time, from years for power to minutes for placement (Section 9.1). And the seed paper adds two things for infrastructure: a coefficient with an owner, and a ledger for the gap between approval and allocation.

## Same words, different work

Three uses of "capacity planning" are out of scope here, and one is partly in.

- **Team or project capacity.** Many tools use the phrase for people's time on a team. This practice covers computing infrastructure, not staffing.
- **Factory capacity.** Manufacturing plans capacity at three levels, from resource planning down to capacity requirements planning. The math is often shared, and the seed paper borrows from it freely (Section 6.3, Section 9.1), but the setting differs.
- **A single server's headroom.** Sizing one machine is a task inside the discipline, not the discipline itself.
- **Telecom network planning (partly in scope).** Carriers call it network planning or dimensioning: sizing links and switches to meet a grade of service. The network that serves a computing fleet is one of this practice's supply layers. Planning a carrier's access network for its subscribers is a neighbouring field with its own literature.

## Why the names matter

A name tells you where someone stands on the map. A space and power planner sees years and megawatts. A capacity engineer sees one service and its requests per second. Both are right, and each misses what the other sees. The discipline is the agreement between them: the team that declares the volume, the service that owns the coefficient, and the planner who carries the gap (Section 14).

That is why the practice keeps one vocabulary ([the glossary](/glossary/)) and translates into it. Whatever you call the work, the [start page](/start/) has a door for you.

## Where this comes from

Seed paper: Section 1 (the problem), Section 3 (what is published), Section 6.3 and Section 9.1 (what it borrows from operations research, manufacturing and sales and operations planning) and Section 14 (who keeps each term true). References cited by number are in the paper's references. The tables are this guide's [argued]; the list is drawn from public writing and is not exhaustive. Only published writing is used as a source.

**Where the names are used in public writing** (checked in December 2026):

- **Capacity management:** Quesada Torres, L., & Colish, D. "SRE Best Practices for Capacity Management." USENIX ;login: 45(4), Winter 2020: https://sre.google/static/pdf/login_winter20_10_torres.pdf ; Meta Engineering, "Viewing the world as a computer: Global capacity management," 6 September 2022: https://engineering.fb.com/2022/09/06/data-center-engineering/viewing-the-world-as-a-computer-global-capacity-management/
- **Capacity and performance management:** the ITIL practice, as described by the IT Process Wiki [19].
- **Infrastructure planning:** Fry, C. "Forecasting Advances and Lessons Learned in Google Infrastructure Planning." International Symposium on Forecasting, 2025, practitioner talk: https://isf.forecasters.org/wp-content/uploads/Chris-Fry_abstract.pdf
- **Data center capacity planning:** FinOps Foundation, "FinOps for Data Center," which says "capacity planning operates on annual or multi-year horizons": https://www.finops.org/framework/technology-categories/data-center/
- **Space and power planning:** Computer Weekly, "Space and power constrain datacentre planning": https://www.computerweekly.com/feature/Space-and-power-constrain-datacentre-planning
- **GPU or AI capacity planning:** Rai, R., Ho, G., & Huang, F. "Meta Capacity Planning for AI Training Hardware." @Scale, 22 August 2024, where demand plans are shaped by "budget, data center power, data center space, and more": https://atscaleconference.com/meta-capacity-planning-for-ai-training-hardware/
- **Cloud capacity planning:** the seed paper, Section 12 and [109].
- **Fleet management, fleet optimization:** Yakovlev, I. "Improving infrastructure efficiency for growing demand in the age of AI." Dropbox, 18 August 2026, which lists "Capacity planning, fleet optimization, storage systems, hardware lifecycle management, and data center engineering": https://dropbox.tech/infrastructure/improving-infrastructure-efficiency-for-growing-demand-in-the-age-of-ai
- **Fulfillment, cloud supply chain:** INFORMS, "Microsoft Cloud Supply Chain," 20 May 2026: "The focus of our work is the fulfillment phase – installing data center capacity": https://www.informs.org/Impact/O.R.-Analytics-Success-Stories/Microsoft-Cloud-Supply-Chain
- **Capacity procurement:** Andreadis, G., Mastenbroek, F., van Beek, V., & Iosup, A. "Capelin: Data-Driven Capacity Procurement for Cloud Datacenters using Portfolios of Scenarios." arXiv:2103.02060, 2 March 2021 [Preprint]: https://arxiv.org/abs/2103.02060
- **Demand forecasting:** Fry (above): "forecasting and capacity planning models that exploit demand and supply fungibility".
- **Capacity engineering:** [13].
- **Capacity efficiency:** [100].
- **Resource management, quota management:** [17].
- **Performance and capacity:** the Computer Measurement Group, whose roots go back to a user group first formed in 1971, whose members focus on the performance of existing systems and on "capacity management" (Wikipedia, "Computer Measurement Group"): https://en.wikipedia.org/wiki/Computer_Measurement_Group
- **Resource provisioning:** Quesada Torres and Colish (above).
- **Sales and operations planning, integrated business planning:** Wikipedia, "Sales and operations planning": https://en.wikipedia.org/wiki/Sales_and_operations_planning ; Wikipedia, "Integrated business planning", which describes IBP as aiming "to align strategic, operational, and financial planning into a single, integrated process": https://en.wikipedia.org/wiki/Integrated_business_planning ; the seed paper, Section 9.1 and [23].
- **Sales and operations execution:** Bower, P. "Direct your supply chain plans to execution." ASCM Insights, which calls S&OE "a weekly (or more frequent) planning process" and says "The processes go hand in hand": https://www.ascm.org/ascm-insights/direct-your-supply-chain-plans-to-execution/
- **Telecom dimensioning:** Wikipedia, "Network planning and design": https://en.wikipedia.org/wiki/Network_planning_and_design
