---
title: "What We Got Wrong"
description: "InFluCard didn't ship. A candid list of the decisions that got us close and the ones that stopped us, written while it was still fresh."
excerpt: "The product worked. The company didn't. Five things we'd do differently, written down before we forget the specifics."
date: "2025-05-15"
category: "Product"
tags: ["postmortem", "lessons", "product"]
image: "/blog.webp"
author: "Team InFluCard"
featured: false
---

InFluCard reached production readiness and stopped there. The rail worked, the creator side had genuine pull, and we didn't make it to launch.

This is the list we wrote in the week after, while the details were still sharp.

## 1. We built for creators and sold to brands

The creator experience was good. Onboarding was fast, the dashboard was clear, payouts were quick, and the waitlist grew without us paying for it.

The brand experience, for most of the first year, was a weekly email and a call.

That was backwards, because brands were the ones writing cheques. Creators loved a product they didn't pay for, and brands tolerated a product they did. When budgets tightened, the side with no switching costs and no dashboard is the side that leaves.

**The lesson isn't "ignore creators".** It's that in a two-sided market, the side that pays needs to feel the product, not just its output.

## 2. We treated regulatory work as a phase

Card issuance, KYC, withholding tax on creator payouts, disclosure compliance, claim substantiation in wellness — we scoped all of it as a workstream to be picked up once the product was proven.

It isn't a workstream. It's a constraint on the product's shape, and discovering that late meant redesigning things that were already built. The payout timing model in particular went through three versions, the last one purely because of how withholding tax had to be deducted for creators over the FBR filing threshold.

Anything that touches money in Pakistan needs the compliance question asked at design time, not review time.

## 3. Six categories was at least three too many

We onboarded beauty, fashion, tech, F&B, home and wellness inside six months, because every category we said no to felt like a brand we were turning away.

Each one has a different return window, a different definition of a confirmed sale, a different compliance surface and a different creator bench. Supporting six meant our attribution logic had six special cases, our payout timing had six configurations, and our brand onboarding had six playbooks.

Three categories done properly would have been a sharper product and a much shorter sales cycle.

## 4. We under-priced our own risk

Absorbing return risk instead of clawing back from creator balances was the right call, and I'd make it again. It was the thing creators trusted us for.

What we got wrong was pricing it. We modelled returns off category averages rather than the actual return behaviour of *social-driven* purchases, which is meaningfully worse — impulse buying and easy returns are the same phenomenon viewed from two sides.

By the time we had real data, our margin assumptions were roughly 30% optimistic.

## 5. We confused waitlist growth with demand

12,400 creators signed up. It felt like traction, it read well in a deck, and it was almost entirely uninformative about whether the business worked.

A creator waitlist is free to join and costs nothing to abandon. The number that mattered — brands willing to commit budget to a category-specific performance campaign with a novel payout structure — was a number we could have measured in month two with ten conversations and didn't seriously test until month nine.

> The metric that grows easily is rarely the metric that's binding. Ours was brand budget commitment, and we spent a year optimising the one that wasn't.

## What held up

Not everything was wrong, and it's worth being fair about which parts.

- **Paying on confirmed sale rather than post delivery.** Creators understood it immediately and it aligned incentives properly.
- **Making the score legible.** Publishing the weights instead of shipping a model was the single most-appreciated decision we made.
- **Refusing exclusivity clauses.** It cost us a handful of brand deals and bought us a creator base that actually trusted us.
- **Eating return risk.** Expensive, correct.

## Why this is still online

The site stays up as a case study — the product thinking, the design system and the engineering are all still work we'd stand behind. The company not making it doesn't retroactively make the decisions bad ones, and it seemed more useful to publish the list than to quietly take it down.
