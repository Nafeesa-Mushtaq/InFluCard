---
title: "Attribution for Influencer Campaigns, Honestly"
description: "Every attribution method for creator marketing is wrong. Here's how each one is wrong, and how to build a number you can defend in a board meeting."
excerpt: "There is no clean way to attribute a creator campaign. There are only methods with known biases — which is fine, if you know the biases."
date: "2025-06-02"
category: "Brands"
tags: ["attribution", "measurement", "analytics"]
image: "/blog.webp"
author: "Team InFluCard"
featured: false
---

Every performance marketer who moves into influencer eventually has the same bad week: the numbers don't tie out, nothing agrees with anything, and the creator's screenshot says something different from the dashboard.

That's not a bug in your setup. Creator attribution is genuinely harder than paid social, for structural reasons.

## Why it's hard

- **The click and the purchase often happen on different devices.** Someone sees a story on their phone at 11pm and buys on a laptop at lunch the next day.
- **Referrer data is disappearing.** In-app browsers, privacy modes and iOS changes strip more context every year.
- **People bypass the link entirely.** They remember the brand name and type it into a search bar. This is a *success*, and most setups record it as organic.
- **Consideration windows vary enormously by category.** A snack is same-day. A sofa is six weeks.

## The four methods, and how each lies

### Unique links

**What it's good at:** clean, per-creator, per-placement granularity. The best default.

**How it lies:** undercounts systematically. Everyone who doesn't click through is invisible, and that group is large — often the majority for high-consideration products.

### Coupon codes

**What it's good at:** survives device switching and manual navigation. Catches people the link misses.

**How it lies:** overcounts. Codes leak to coupon aggregator sites and get used by people who never saw the creator. It also changes behaviour — a discount converts people who'd have bought anyway.

### Post-purchase survey

**What it's good at:** the only method that catches the "saw it, searched later" path.

**How it lies:** memory is bad and recency wins. People credit the last thing they remember, which biases toward whatever they saw most recently rather than what actually persuaded them.

### Geo or time-based holdout

**What it's good at:** it's the only one that measures *incrementality* — sales that wouldn't have happened otherwise.

**How it lies:** it doesn't, much. It's the most honest method. It's also expensive, slow, and needs enough volume to be statistically meaningful, which is why almost nobody runs it.

## What we actually did

We ran links as the primary, codes as a fallback bound to the specific creator, and a survey on the thank-you page. Then, quarterly, we ran a geo holdout on the biggest brands to calibrate how much the first three were undercounting.

That calibration factor was the useful output. For most categories, link-based attribution captured somewhere between 55% and 75% of the incremental revenue a campaign actually drove. Knowing that number let us tell a brand "your measured ROAS is 3.1x, your true ROAS is closer to 4.5x" and defend it.

> The goal isn't a perfect number. It's a consistently biased number plus a known correction factor. That's what every mature measurement practice actually is, including the ones that sound more scientific.

## Setting the window

The most common self-inflicted wound is a 7-day attribution window applied to everything because that's what the paid social team uses.

Set it from your actual purchase cycle:

| Category | Suggested window |
| --- | --- |
| F&B, low-ticket beauty | 3 – 7 days |
| Apparel, accessories | 7 – 14 days |
| Audio, small appliances | 14 – 30 days |
| Furniture, high-ticket tech | 30 – 60 days |

A short window on a long-consideration product will tell you creator marketing doesn't work for you. It won't be measuring that.

## The three-line version

1. Use links as primary, codes as a fallback, survey as a backstop.
2. Set the window from your purchase cycle, not your paid social convention.
3. Run a holdout once a quarter so you know how wrong the other three are, then correct for it and stop arguing about it.
