---
title: Planning capacity you sell
seoTitle: Capacity planning for cloud and GPU providers: what you can sell
short: When you sell capacity, demand arrives as contracts and a sales pipeline, and supply is what you can promise. How to plan sellable capacity, oversubscription, contract terms and renewals.
description: Capacity planning for cloud and GPU providers: sellable capacity, the pipeline as declarations, oversubscription as a firmness class, contract terms.
kind: across
order: 21.7
cadence: annual, quarterly, monthly, weekly
altitude: envelope, region, portfolio
levels: practicing, leading, capital, supply
seed: 4, 5.4, 6.1, 6.2, 6.3, 6.7, 9.3, 12, 13, Appendix B
---

*Status: draft, open for argument. Written in December 2026 from the seed paper and the public filings it cites. Most of the guide is written from the side that uses capacity; this page turns it around. Discussion: [The Commons](https://github.com/anacay/cpp/discussions/categories/the-commons).*

Planning capacity you sell means promising capacity to customers only as fast as supply can deliver it, in the right shape, place and time. A cloud or GPU provider's demand arrives as signed contracts and a sales pipeline. Its supply is bought on longer terms than most of those contracts. The discipline is the same: declarations, commit points, firmness and a ledger. What changes is that a missed promise lands on a customer.

## What changes when you sell capacity

- **Demand comes in two kinds.** Signed contracts are committed demand, with dates and ramps. The pipeline is forecast demand, with stages and odds. Keep the two apart in every report [argued].
- **The pipeline is a declaration register.** The seed paper says so for mid-sized companies: many already keep one under another name, "the sales pipeline, with stages and historical win rates by stage". It advises: "Feed late-stage deals into the capacity plan, then score them against actual usage" (Section 12). The stages work like a launch's: intent, dated, configured ([demand and declarations](concept-demand-and-declarations.md)).
- **Supply terms outlast customer terms.** One GPU cloud sells capacity "on a take-or-pay basis", under contracts averaging "approximately five years" [68]. Data center leases run "15 to 20 years" [72]. Another provider warns that its long-term leases "typically do not align with the duration and pricing of customer contracts" [69]. The gap between the two terms is a risk with an owner (Section 6.2, Appendix B).
- **A miss lands on a customer.** Inside one company, a late machine becomes a bridge and a ledger entry. For a seller, it can be a missed date in a contract.

## Sellable capacity

Sellable capacity is what you can still promise, by shape, place and date. One way to count it [argued]:

*Sellable capacity = practical capacity, at a stated firmness − named buffers − committed demand.*

- **Firmness.** Live capacity can be sold now. Contracted capacity can be sold forward at its delivery date, with a clause for a slip (Section 6.7). Planned capacity is not yet sellable.
- **Buffers.** Practical capacity is already net of redundancy, maintenance reserve and queueing headroom (Section 4). Name any other buffer and give it an owner ([buffers and reserves](concept-buffers-and-reserves.md)).
- **Shape.** Publish sellable capacity by shape, site and month, never as one total. A total hides the shape that is sold out [argued].

## Oversubscription is a firmness class

Selling more than you hold isn't a failure when it's designed. The seed paper separates *capped issue*, which limits approval to sourceable supply, from *designed over-issue*, which "sells entitlements beyond supply under a stated firmness class" (Section 6.1). Borg runs that way inside one company: "every user has infinite quota at priority zero" [17]. Pooled quota "relies on *oversubscription*", and a stockout "occurs when oversubscription fails" [7].

So write the class into the contract: firm, best-effort or preemptible. Price each class differently. Size the oversold amount against a stockout rate you have stated in advance [argued]. The failure is the *undesigned gap*: selling firm capacity you can't deliver.

## Ramps, renewals and expiries

- **A ramp is a staged declaration.** Plan supply to the ramp, not to the full contract on day one. The same shape appears on the supply side: one utility's data center tariff steps contract capacity through "no less than 50, 65, 80 and 90%" of the full amount in years one to four [114].
- **A take-or-pay floor is committed demand.** Plan the floor as firm, and anything above it as forecast [argued].
- **An expiry is capacity coming back.** Treat it as dated supply with odds attached, and use the renewal record for the odds [argued]. Capacity that returns in a shape nobody else buys is stranded, so check the shape before you sign.
- **A renewal is a commit point.** Put every renewal date on the commit-point map, with the decision needed by then ([commit points](concept-commit-points.md)) [argued].

## Before you sign a deal

The buyer's checklist ([before you sign](buying-accelerators.md#before-you-sign-qualify-the-capacity)) has a mirror for the seller [argued]:

1. Is the shape free at that site, on those dates, after buffers?
2. Which supply layers does the deal need, and have their commit points passed? A deal that needs a new hall in nine months can't be signed against a two-year build.
3. Which firmness class is being sold, and is it in the contract?
4. Does the deal's ramp match the supply ramp?
5. At expiry, does the capacity return to a shape others will buy?
6. Who owns the gap if supply slips? Name the person, and agree the remedy now.

## Who gets capacity when it's short

A provider that also runs its own products must choose between internal and external demand. Some state their order in public; none publishes the mechanism (Section 13; [buying accelerator capacity](buying-accelerators.md#who-gets-scarce-accelerators)). The seed paper's rule applies: "Shortage rules come before the shortage" (Section 9.3). Write the rule down while nobody is waiting, and make each customer's class plain in the contract.

## Where we're unsure

Open questions, for [The Commons](https://github.com/anacay/cpp/discussions/categories/the-commons):

1. **How much oversubscription is safe for accelerators,** when a stockout lasts as long as a supply layer takes to fix? No public figures were found.
2. **What renewal rate should a plan assume** for multi-year GPU contracts? The market is too young to have a record.
3. **How should firmness classes be priced** so that the cheap class doesn't eat the firm one?

## Where this comes from

Seed paper: Section 4 (practical capacity), Section 5.4 (declarations), Section 6.1 (capped issue and designed over-issue), Section 6.2 (contracts), Section 6.3 (buffers), Section 6.7 (supply stages), Section 9.3 (shortage rules), Section 12 (the sales pipeline as a declaration register), Section 13 (what is unknown) and Appendix B (contracts). References cited by number are in the paper's references. The split of demand into committed and forecast, the sellable-capacity count, the classes in contracts, the treatment of expiries and renewals, and the seller's checklist are this guide's [argued]. This page adds no new outside sources; every quote comes from the seed paper's own references.
