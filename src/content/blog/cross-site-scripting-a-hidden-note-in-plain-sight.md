---
title: "A Hidden Note in Plain Sight: A Plain-English Look at the Second Flaw I Tested"
date: "2026-12-10"
slug: "cross-site-scripting-a-hidden-note-in-plain-sight"
author: "David Arago"
categories: ["Blog", "Security"]
excerpt: "The second flaw I tested. A hidden instruction ran in every visitor's browser and borrowed an admin's login. Five safe tests show how far it reached, and how to get it fixed properly."
featuredImage: "/images/blog/cross-site-scripting-test-hidden-note-plain-sight.webp"
featuredImageAlt: "Login page of the Holey practice app with a cross-site scripting label, a script box, and an arrow pointing into the login form."
---
This is the follow-up to the [template injection post](/blog/one-small-flaw-a-lot-of-access/). It uses the same practice site and the same goal: show what one small gap allows, so you can make good decisions early. Everything ran against that practice site, not a real business.

This time the flaw is called **cross-site scripting**. The website let a visitor's typed text land in a web page as instructions, and the visitor's browser carried them out. The mistake is the same as last time. The difference is where the instructions run: in the browser, not on the server.

It also rhymes with [prompt injection](/blog/architecting-trust-prompt-injection/), the AI version of this problem, where a model follows hidden instructions in a web page or document.

## How I checked, step by step

I ran five short tests, each building on the last.

- **Does typed text get treated as code?** I typed a snippet of markup into the search box instead of a word. The site placed it straight into the page, and the browser ran it instead of showing it. That confirmed the site was not keeping visitor text as text.

  What to look for: the search page ran the markup I typed instead of displaying it as words.

  <figure class="wp-block-image size-large"><a href="/images/blog/xss-01-search-box-injection.webp" target="_blank" rel="noopener"><img src="/images/blog/xss-01-search-box-injection.webp" alt="Terminal output from the search test: plain text came back encoded, while injected bold, script, image and SVG tags came back unencoded and ran in the browser." width="960" height="644" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The search page ran the injected markup. Tap the image to open it full size.</figcaption></figure>

- **Can I plant it so it runs for everyone?** I posted a normal-looking post that carried a hidden instruction. The site saved it and then served it to every visitor who opened the page. There was no link to click. It ran on an ordinary visit.

  What to look for: the post looks normal, yet the hidden instruction runs for each visitor who opens it.

  <figure class="wp-block-image size-large"><a href="/images/blog/xss-02-stored-post-every-visitor.webp" target="_blank" rel="noopener"><img src="/images/blog/xss-02-stored-post-every-visitor.webp" alt="Terminal output showing a stored snippet served unencoded on the home feed and on its own snippet page." width="960" height="376" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The stored post running for any visitor. Tap the image to open it full size.</figcaption></figure>

- **Will a quick filter stop it?** The site removed one spelling of one risky tag, a lowercase script tag. I changed the capitalization, and the filter missed it. Then I used an image tag with an error handler, which needs no script tag at all. Both went straight through. A "block the bad word" fix is not real protection.

  What to look for: the filter blocked one exact spelling, and a small change got past it.

  <figure class="wp-block-image size-large"><a href="/images/blog/xss-03-filter-bypass.webp" target="_blank" rel="noopener"><img src="/images/blog/xss-03-filter-bypass.webp" alt="Terminal output showing the filter removing lowercase script tags, while a mixed-case script tag and an image error handler were stored unchanged." width="960" height="499" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The altered payload getting past the filter. Tap the image to open it full size.</figcaption></figure>

- **Does the same trick work in a profile?** I put a hidden instruction in my profile's "about" box. Anyone who viewed my profile loaded it. Same flaw, a second doorway.

  What to look for: the hidden instruction sits in a profile field, and it runs for anyone who views that profile.

  <figure class="wp-block-image size-large"><a href="/images/blog/xss-04-profile-about-box.webp" target="_blank" rel="noopener"><img src="/images/blog/xss-04-profile-about-box.webp" alt="Terminal output showing a profile about field saved with a script tag and served back to profile visitors as live markup." width="960" height="222" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The profile page carrying the hidden instruction. Tap the image to open it full size.</figcaption></figure>

- **What is the worst a visitor's session allows?** I planted a hidden instruction in a post. When an administrator simply viewed the page, their browser quietly handed their logged-in session to me. With that session I opened the admin area and saw 229 password hashes, without ever knowing a password.

  What to look for: the admin area opens with a session I borrowed, and no password was entered.

  <figure class="wp-block-image size-large"><a href="/images/blog/xss-05-admin-session-borrowed.webp" target="_blank" rel="noopener"><img src="/images/blog/xss-05-admin-session-borrowed.webp" alt="Terminal output showing a session cookie captured from an admin's browser and replayed to reach the admin panel. The cookie value is covered." width="960" height="280" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The admin area reached with a borrowed session. Tap the image to open it full size.</figcaption></figure>

## How this affects your system

Technically, the injected code runs with the same access as the page it lives on, and the page has your site's address. Four effects follow from that.

- **Scripts run as your site.** The browser trusts anything served from your domain. Injected code can read the page, change it, and send requests as the logged-in user. Test 1 showed the browser running the markup instead of displaying it.
- **Stored payloads persist.** When the site saves visitor text without cleaning it, the payload is served to every later viewer (test 2). One saved comment or post can keep attacking people long after it was written.
- **Session cookies can be read by page code.** A session cookie is the token that tells the server you are logged in. If page scripts can read it, they can send it elsewhere. Test 5 used a borrowed admin session to open the admin area with no password. The cookie had no HttpOnly flag, so page scripts could read it. Setting that flag stops them from reading it.
- **Blocklists fail.** Test 3 showed that blocking one spelling of one tag does not stop the attack. Input has to be handled by a rule that covers all of it, such as escaping text by default when it goes into a page.

Every user-editable field is an entry point. The search box (test 1), the post body (test 2) and the profile field (test 4) all reached the same result. A review should cover all of them, not only the one that was reported.

A Content Security Policy is a second layer that limits which scripts a page may load. It is the same kind of header this site now sends. I did not test it against the practice site, so I can't say how much it would have blocked here.

For your developer, the fix usually means:
- escaping visitor text by default when it goes into a page,
- validating input on the server instead of filtering a list of bad words,
- setting session cookies as HttpOnly, Secure and SameSite,
- adding a Content Security Policy that blocks inline scripts,
- re-testing with the same payloads.

## How this affects your business

For a business owner, the technical details become four practical risks.

- **Customers lose control of their accounts.** A borrowed session signs someone else in as that customer. The customer will blame your site, whether or not they are right to.
- **One admin visit can expose everything.** Test 5 showed one administrator's browser was enough to open every account. If your team uses the admin area, that exposure is the risk to plan for.
- **Fake login boxes can sit on your real site.** The code can collect what visitors type, including passwords, and it appears on your genuine domain. Customers have no reason to suspect it.
- **The cleanup costs time and trust.** You may need to reset sessions, change passwords, remove planted content, and write to customers. Depending on your location and the data involved, you may also have to notify people. Check that with a qualified advisor before you need it.

Internal tools carry the same risk. A vibe-coded app that staff log into can give one compromised browser access to the whole team's data.

## If you find this on your site, here is a safe way to handle it

Every problem above traces back to a small number of causes a professional can put right, and catching them before launch costs far less than cleaning up after. This kind of flaw is fixable by the right person. Your role is to make that happen safely.

The goal here is not to make you a security expert. It is to help you notice problems early enough to bring in the right person. Free tools such as ZAP, an open-source scanner that was maintained under the OWASP Foundation and is now maintained by Checkmarx, can flag issues like the ones in this post on a site you own. Checkmarx also sells commercial tools that scan the code itself. A scanner's report is a starting point, not a verdict. It can miss problems and raise false alarms, so give the results to a qualified person to check. Only scan sites you own or have written permission to test.

**Please read this first.** The exact fix depends on how your site was built and where it is hosted. The same flaw on two sites can need two different repairs. A well-meaning change by someone who does not know the setup can make things worse, take the site offline, or open a new gap while closing this one. So the points below are about getting it fixed properly, not about fixing it yourself.

- **Do not patch it yourself, and do not let anyone "quick fix" it live.** As the filter test showed, a fast partial block can look solved while leaving the door open.
- **Reduce exposure while you wait.** If the affected area is an internal tool, it can be kept off the open internet and limited to the people who truly need it. Ask your host or developer to arrange that.
- **Write down what was found and where.** A short note with your screenshots gives the person who fixes it a clear starting point.
- **Bring in the right person.** Usually whoever built the site, or a security professional. Hand them the finding and let them choose the correct fix for your setup.
- **Treat active sessions and exposed data as already at risk.** After the repair, logged-in sessions should be reset and any exposed passwords changed. Ask your developer to handle that as part of the work.
- **Ask for the root causes to be fixed, not just this example.** The site should show visitor text as text, handle all input the same way, and keep login sessions out of reach of page code. You do not need the technical detail. You need to confirm your professional met those goals.
- **Have it checked again after the fix.** A quick re-test by someone qualified confirms the door is actually closed.

None of this asks you to become technical or to touch the repair. It asks you to slow down, limit exposure in the meantime, and let someone who knows your environment do the work the right way.

## The takeaway

This flaw borrows the trust your customers place in your site. They see your address, your branding and your login page, and they have no reason to doubt any of it. Injected code counts on that trust, and any harm it does is charged to your name.

I planned these tests with the help of AI and ran them against a site I built on purpose. I am not a career hacker, and I still got from a search box to a borrowed admin session. Someone who does this for a living, aiming at a real site, would not stop where I did.

So treat this as a job for an expert, not a weekend project. A small flaw becomes a public one when someone tries to fix it quickly. If it were my site, and real people were trusting it with real data, I would hire a qualified security professional and let them close it properly.

## Where to go from here

If you are getting ready to put something live, have someone qualified look before launch. You do not need to become an expert, and you do not need to touch the code. You need a clear picture of where you stand and a professional ready to close the gaps before your customers and their data depend on the site. The [Launch Risk Review](/launch-risk-review/) is a good place to start.
