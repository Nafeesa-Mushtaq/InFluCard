---
title: "Behind the Scenes: Building the Payout Rail"
description: "Why the hard part of a creator cashback card was never the card — it was deciding when a sale is real enough to pay out on."
excerpt: "Everyone assumes the card is the hard part. It isn't. The hard part is the twelve hours between a purchase and a payout."
date: "2025-08-06"
category: "Product"
tags: ["engineering", "product", "payments"]
image: "/blog.webp"
author: "Team InFluCard"
featured: false
---

The pitch was one line: creators get paid the moment a sale is confirmed, straight onto a card. Every part of that sentence turned out to be a decision with teeth.

## "The moment a sale is confirmed"

A sale has at least four moments you could call confirmation.

1. The order is placed.
2. The payment is captured.
3. The order ships.
4. The return window closes.

Pay at (1) and you'll pay out on abandoned and failed payments. Pay at (4) and you're back to a 30-day wait, which is the exact problem you set out to solve.

We ended up paying at (2) with a category-specific delay, and eating the return risk ourselves. That last part was the real decision. It means our margin absorbs returns rather than the creator's balance going negative — which sounds generous but was actually the only workable answer. A card balance that can go negative is not a payout, it's a loan, and that changes what you are as a company.

## Attribution is where the bodies are buried

Per-creator links are easy. Making them survive contact with reality is not.

- iOS strips referrer data in more contexts every release.
- People screenshot a link and type the domain manually.
- Someone clicks on their phone and buys on a laptop.
- Brands' own checkouts drop UTM parameters between the product page and the thank-you page.

We handled these with a layered approach — link parameters first, then a coupon code fallback bound to the creator, then a post-purchase "how did you hear about us" attribution as a last resort. None of the three is reliable alone. Together they got us to a number we were willing to pay real money against.

The uncomfortable truth is that all attribution is an estimate. The useful question isn't "is this exact" but "is this consistently biased in a way both sides understand".

## The score had to be legible

Early versions of the InFluCard score were a model. It performed well and creators hated it, because when their rate dropped they couldn't tell why.

We replaced it with four visible inputs and published the weights:

```
score = 0.40 × conversion
      + 0.30 × audience authenticity
      + 0.20 × brand feedback
      + 0.10 × consistency
```

The simpler version predicted slightly worse and worked much better, because creators could act on it. A metric people can't act on is a metric that just makes them anxious.

## What we'd do differently

**Start with fewer categories.** We onboarded across beauty, fashion, tech, F&B, home and wellness in the first six months. Each has a different return window, a different compliance surface and a different definition of a confirmed sale. Three categories done properly would have got us further.

**Build the brand dashboard earlier.** We spent the first year making the creator experience good and the brand experience a weekly email. Brands renew on what they can see.

**Take the compliance work seriously from day one.** Disclosure requirements, withholding tax on creator payouts, claim substantiation in wellness — none of it is optional, all of it is boring, and retrofitting it took longer than building it would have.

> The thing nobody tells you about fintech-adjacent products is that the interesting engineering is maybe 20% of the work. The rest is deciding, precisely, what you mean by words like "confirmed", "settled" and "eligible" — and then defending those definitions to everyone who'd prefer a different one.

## Where it landed

The rail worked. Confirmed sale to spendable balance ran at a median of 31 hours across our partner set, and the failure mode we worried most about — creators seeing a balance appear and then vanish — never happened, because we'd made it structurally impossible.

That we didn't get to run it at scale is a different post.
