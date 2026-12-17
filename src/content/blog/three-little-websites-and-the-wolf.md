---
title: "Three Little Websites and the Wolf Who Typed 7 Times 7"
date: "2026-12-12"
slug: "three-little-websites-and-the-wolf"
author: "David Arago"
categories: ["Blog", "Security"]
excerpt: "Three pigs each launched a website. A wolf visited all three. The first lost everything to a small sum, the second to a friendly comment. Here is what the third pig did differently."
featuredImage: "/images/blog/three-little-websites-and-the-wolf.webp"
featuredImageAlt: "A wolf sits at a laptop showing 7 times 7, facing three houses made of straw, sticks and bricks. A dashed arrow runs from the laptop to the straw house."
---
Once upon a time, three little pigs each opened a small business, and each one needed a website.

## The house of straw

The first pig was in a hurry. One afternoon the pig described the site to an AI tool, watched the code appear, and launched before dinner. It had a sign-up form, a login page and a friendly greeting: "Hello, [your name]."

A wolf came by that evening. This wolf had given up huffing and puffing years ago, because typing was less work.

In the box that asked for a name, the wolf typed a sum: 7 times 7.

The site answered, "Hello, 49."

<figure class="wp-block-image size-large"><a href="/images/blog/ssti-detect-template-injection-7x7.webp" target="_blank" rel="noopener"><img src="/images/blog/ssti-detect-template-injection-7x7.webp" alt="Terminal output showing that the payload 7 times 7 came back as 49, confirming the site evaluated the input instead of printing it." width="960" height="510" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">From the real test: 7 times 7 came back as 49. Tap the image to open it full size.</figcaption></figure>

The wolf smiled. A site that does the math will do other things it's told.

From there the wolf worked inward, one room at a time: the site's settings and secret keys, then the computer underneath, then the customer list. The passwords on that list were scrambled in an old, weak way, and one of the first the wolf unscrambled belonged to the pig.

By morning the house of straw belonged to the wolf. The walls still stood, but the wolf now gave the orders inside them, and could have moved them or knocked them flat. Everything the house held had gone with it.

The first pig slept well that night, because nothing on the site looked any different. The pig found out weeks later, from a customer who wanted to know why a stranger was using their account.

Every step the wolf took is in [One Small Flaw, a Lot of Access](/blog/one-small-flaw-a-lot-of-access/).

## The house of sticks

The second pig heard what happened and took more care. This pig's developer made sure the greeting only repeated what a visitor typed. The developer also added a filter that removed the one word wolves were known to use.

The wolf came by and typed 7 times 7.

The site answered, "Hello, 7 times 7."

So the wolf left a friendly note on the site, with an instruction for web browsers tucked inside. The filter knew only one spelling of the wolf's word, and a capital letter got past it.

The next morning, the pig logged in as administrator and read the note. While the pig read, the pig's own browser followed the hidden instruction and handed the wolf the pig's logged-in pass. The wolf walked into the admin area without a password and found every customer account on one page.

<figure class="wp-block-image size-large"><a href="/images/blog/xss-05-admin-session-borrowed.webp" target="_blank" rel="noopener"><img src="/images/blog/xss-05-admin-session-borrowed.webp" alt="Terminal output showing a session cookie captured from an admin's browser and replayed to reach the admin panel. The cookie value is covered." width="960" height="280" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">From the real test: the admin area, opened with a borrowed session and no password. Tap the image to open it full size.</figcaption></figure>

The house of sticks never fell. Its walls and roof were untouched, and the wolf never gave it a single order. The wolf had simply been let in with the pig's own pass, and everything inside was open to it.

All the second pig ever saw was a nice comment.

Every step of this visit is in [A Hidden Note in Plain Sight](/blog/cross-site-scripting-a-hidden-note-in-plain-sight/).

## The house of bricks

The third pig did one thing the others skipped. Before launch, the pig asked someone qualified to test the site.

That person tried the sum and the note, and both worked. The developer fixed the cause: everything a visitor typed, anywhere on the site, would be shown as plain text and never followed as an instruction.

The wolf typed 7 times 7, and the site answered, "Hello, 7 times 7." The wolf's note appeared as odd-looking text, hidden instruction and all, and the pig deleted it before lunch.

The house of bricks stood, and everything in it stayed where the pig had put it.

The wolf went looking for a different village.

## What's true in this story

The first two houses are real, apart from the pigs. I built one practice website with both mistakes in it and ran the wolf's steps myself. On my site both mistakes were open at once. The story splits them between two pigs. In website terms, the house is the server and the code that run the site, and what's inside is the customer data and accounts.

**The straw house** is a flaw called template injection, and it attacks the server: the wolf's instructions ran on the computer that hosts the site. I cracked four of the 229 stored passwords, and one was the administrator's. The orders I gave the server only read information. I did not test changing or deleting anything, though I expect that access would allow it.

**The stick house** is a flaw called cross-site scripting, and it attacks the browser: the wolf's instructions ran on the administrator's own computer, inside the page they were reading. The admin area I opened with the borrowed session listed all 229 scrambled passwords.

**The brick house** shows what the fixes change. I didn't build it or test it.

If your own site is close to launch, the [Launch Risk Review](/launch-risk-review/) is how you find out which house you built.
