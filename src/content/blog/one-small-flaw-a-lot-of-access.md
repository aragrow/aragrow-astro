---
title: "One Small Flaw, a Lot of Access: A Plain-English Look at a Website Security Test"
date: "2026-12-09"
slug: "one-small-flaw-a-lot-of-access"
author: "David Arago"
sticky: true
categories: ["Blog", "Security"]
excerpt: "Whether you vibe code a small internal app or commission a full website, one common coding mistake can open a lot of access. Five safe tests show how far it reaches, and how to get it fixed properly."
featuredImage: "/images/blog/website-security-test-vulnerable-practice-app.webp"
featuredImageAlt: "Login page of Holey, a deliberately vulnerable practice web app, under a red banner reading Deliberately vulnerable training app. Run on localhost only."
---
Maybe you vibe coded a small app for your team, describing what you wanted to an AI tool and letting it write the code. Maybe you commissioned a full website from an agency. Either way, here is something worth seeing before you launch. I set up a practice website on purpose with a common coding mistake in it, then ran a series of safe tests to show what someone could reach through that single flaw. Everything ran against that practice site, not a real business.

The practice site uses Python, the Flask web framework (the Python tool that runs the site), and a PostgreSQL database (where the site keeps its data). These are common, widely used tools. The mistake is not about which tools you pick. It is about how they were put together, so it can happen to almost any site.

The flaw is called **template injection**. A template is the layout a site fills in with data, such as a page that says "Hello, [name]." The website took something a visitor typed and ran it as instructions instead of showing it as plain text. Everything below follows from that one mix-up.

It also has a cousin in the AI world, called [prompt injection](/blog/architecting-trust-prompt-injection/). An AI assistant cannot always tell information from instructions, so text it reads, from a person or hidden in a web page or email, can steer what it does.

## How I checked, step by step

I ran five short tests, each building on the last.

### 1. Does the site follow my instructions?

I typed a simple sum where a name should go. The site did the math and answered back. That told me it was running my input, not just displaying it.

What to look for: I typed 7 × 7, and the site answered 49. It did the math instead of showing my text.

<figure class="wp-block-image size-large"><a href="/images/blog/ssti-detect-template-injection-7x7.webp" target="_blank" rel="noopener"><img src="/images/blog/ssti-detect-template-injection-7x7.webp" alt="Terminal output showing that the payload 7 times 7 came back as 49, confirming the site evaluated the input instead of printing it." width="960" height="510" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The site did the math (7 times 7 came back as 49) instead of showing what I typed. Tap the image to open it full size.</figcaption></figure>

### 2. Will it show me its settings?

I asked for the site's internal configuration. It handed over its setup, including a private key meant to stay secret. With that key, someone could forge a session, which is the record that says you are logged in. A forged session could sign in as any user, including the administrator, without a password.

What to look for: the line marked SECRET_KEY. A visitor should never be able to see that value.

<figure class="wp-block-image size-large"><a href="/images/blog/ssti-read-flask-config-secret-key.webp" target="_blank" rel="noopener"><img src="/images/blog/ssti-read-flask-config-secret-key.webp" alt="Terminal output reading the site's configuration, exposing its SECRET_KEY and a planted flag value." width="960" height="325" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">The configuration, including the secret key, returned to a visitor. Tap the image to open it full size.</figcaption></figure>

### 3. Can I reach deeper?

I stepped from that opening into the parts of the program that run behind the scenes. That gave me a working route to the os module, the part of Python that lets a program talk to the computer it runs on.

### 4. Can I run commands on the server?

I ran four read-only commands: `id`, `whoami`, `uname` and `pwd`. The server answered with its account name, its operating system details and the folder it was running in. At that point, the visitor was effectively operating the computer behind the website.

### 5. Can I get the user accounts?

To reach the user list, I first read the database login from the server's settings and connected to the database directly. Then I pulled the list of registered users and recovered their passwords, because they were stored as unsalted MD5 hashes. MD5 is an old, fast format that cracking tools can break quickly. Within seconds I had working logins, including the administrator.

What to look for: each row pairs a username with its password, and the admin account is in the list.

<figure class="wp-block-image size-large"><a href="/images/blog/ssti-dump-crack-user-passwords.webp" target="_blank" rel="noopener"><img src="/images/blog/ssti-dump-crack-user-passwords.webp" alt="Terminal output dumping 229 user rows from the database and cracking four of the weakly stored passwords, including the administrator." width="960" height="530" loading="lazy" decoding="async"/></a><figcaption class="wp-element-caption">Usernames and recovered passwords (admin included) from the practice site's database. Tap the image to open it full size.</figcaption></figure>

## How this affects your system

Technically, the chain has four links. Each one builds on the one before.

- **The site runs visitor input as template code.** Test 1 showed the server evaluating what I typed. Once that happens, input can reach objects the site uses internally.
- **Session signing keys can leak.** The site's secret key signs the session cookies that prove who is logged in. Anyone with that key can forge a session for any user, including an administrator (test 2).
- **The site's code can run commands.** The route from the template reached the os module, so commands ran on the server as the site's own user account (tests 3 and 4). Anything that account can open is reachable: the site's files, other projects on the same machine, and on a real server, possibly cloud keys and logins for other systems.
- **Database credentials sit where templates can read them.** The database login was in the server's environment. I used it to connect to the database directly (test 5).
- **Passwords used a weak hash.** Unsalted MD5 is fast to reverse with cracking tools. Test 5 cracked four of 229 passwords, and one of them belonged to the administrator.

I did not test whether the same access could change data, plant files or add a hidden administrator. I expect it could, but I did not run that step.

For your developer, the fix usually means:
- building pages from fixed templates, and passing visitor input in as data,
- storing passwords with bcrypt or scrypt instead of a fast, unsalted hash such as MD5,
- keeping secrets out of the environment a template can read,
- giving the database account and the site's user account only the access they need,
- re-testing with the same payloads.

## How this affects your business

For a business owner, the same chain turns into four practical risks.

- **Customer data can be exposed.** Usernames and passwords are the first thing at risk. If the database holds orders, contact details or other customer records, those are in reach too.
- **One admin account opens everything.** Test 5 recovered the administrator's login. Whoever holds it can see and change what the admin area controls.
- **The server itself can be taken over.** An attacker running commands on your server can stop the site, delete or alter data, or use the machine for their own purposes. If the server holds keys for email, payments or cloud storage, those are exposed as well.
- **Cleanup takes time, money and trust.** You may need to rotate every password and key, rebuild parts of the system, and write to customers. Depending on your location and the data involved, you may have to notify people. Check that with a qualified advisor before you need it.

Internal tools carry the same risk. A vibe-coded app that staff log into can expose the team's data to anyone who can reach it on the office network.

## If you find this on your site, here is a safe way to handle it

Each problem above has a handful of underlying causes, and a professional can fix those. Catching them before launch costs far less than cleaning up afterward. Your part is to make sure the right person does the work safely.

The goal here is not to make you a security expert. It is to help you notice problems early enough to bring in the right person. Free tools such as ZAP, an open-source scanner that was maintained under the OWASP Foundation and is now maintained by Checkmarx, can flag issues like the ones in this post on a site you own. Checkmarx also sells commercial tools that scan the code itself. A scanner's report is a starting point, not a verdict. It can miss problems and raise false alarms, so give the results to a qualified person to check. Only scan sites you own or have written permission to test.

**Please read this first.** Which fix you need depends on how the site was built and where it is hosted. Two sites with the same flaw can still need different repairs. A well-meant change from someone who does not know the setup can backfire. It can take the site offline, lose data, or open a new gap while closing this one. So the points below are about getting the problem fixed properly, not about fixing it yourself.

- **Leave the repair to a professional, and do not let anyone make a live "quick fix."** A rushed change on a running site is how small problems become big ones. Pause before anyone touches anything.
- **Reduce who can reach the site while you wait.** If it is an internal tool, it can be kept off the open internet and limited to the people who truly need it. Ask your host or developer to arrange this. It lowers exposure without changing the site itself.
- **Keep a record of the finding and its location.** A short note with any screenshots gives the person who fixes it a clear starting point and saves hours.
- **Involve a qualified person.** Often that is whoever built the site, or a security specialist. Hand them the finding and let them choose the correct fix for your setup.
- **Assume anyone may have seen the exposed information.** Once a flaw has been open, the passwords, keys and database password need changing after the repair. Have your developer include that in the work.
- **Ask for the underlying causes to be fixed, not only the example.** Put simply, visitor input should stay text, passwords should use current protection, and secrets should sit out of public reach. You do not need the technical detail. You need to confirm your professional met those goals.
- **Confirm the fix with a second test.** A follow-up test by a qualified person shows whether the fix worked, instead of assuming it did.

You don't have to become technical or do the repair yourself. Slow down, protect the site while you wait, and let someone who knows your setup do the work properly.

## The takeaway

One ordinary coding mistake, the kind that is easy to introduce and easy to miss, can connect a public web page to your private data and to the computer it runs on. Internal tools feel safer because they are "not on the internet," yet if everyone on the office network can reach them, the same path is open. That includes the small app someone vibe coded in an afternoon to save the team a few hours a week.

This post exists because I worked out these tests with an AI assistant, then ran them against a site I built for that purpose. I do not do this for a living. If someone like me can map out these steps and carry them out, a skilled attacker with real intent and better tools would go much further, and much faster.

So please don't read this as a challenge to fix it yourself over the weekend. These flaws are easy to misjudge, and a well-meaning repair can open a new hole or take your site down.

If my own site had these weaknesses and held data I cared about, I would not try to play the lone fixer. I would bring in a qualified security professional to handle it properly. Knowing when a job needs an expert is part of doing it well.

## Where to go from here

Before you launch, get a qualified person to review the site. You do not need to become an expert or touch the code. You need an honest picture of where the gaps are, and a professional ready to close them before your customers and their data depend on the site. The [Launch Risk Review](/launch-risk-review/) is a good place to begin.
