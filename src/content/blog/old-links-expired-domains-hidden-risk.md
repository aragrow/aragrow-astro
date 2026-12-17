---
title: "Someone Else Now Owns a Domain Your Site Still Trusts"
date: "2026-12-11"
slug: "old-links-expired-domains-hidden-risk"
author: "David Arago"
categories: ["Blog", "Security"]
excerpt: "A domain your site links to or pulls an image from doesn't stay owned by the same person forever. When it lapses, whoever registers it next inherits every link still pointing at it, including yours."
featuredImage: "/images/blog/old-links-expired-domains-hidden-risk.webp"
featuredImageAlt: "Two browser windows, one showing a link to your-old-vendor.com on a normal page, the other showing the same domain now labeled re-registered, with a new owner at the same address."
---
While cleaning up some older posts on this site, I found links and a couple of hotlinked images pointing at a domain from an earlier version of the business. That domain is still active and still belongs to its original owner, so nothing was wrong there. It did make me look at what would have happened if the registration had lapsed and someone else had picked it up.

A domain name works like a lease. Someone has to renew it, pay for it, and keep the registration current. When they don't, for any reason (the business closed, the renewal email went to a dead inbox, nobody remembered the password), the domain becomes available again. Anyone can register it. And every link, image, or script on the internet that still points at that domain now points at whatever the new owner puts there.

## How this plays out

Picture a domain that an old vendor, an old version of a business, or a developer who moved on used to own. The business stops paying for it. A few months later, someone else registers it and puts up a page: a storefront for counterfeit goods, a phishing form, or a page that serves malicious scripts to anyone whose browser loads it.

Nothing about the old links changed. Your blog post, your partner's resource page, your own documentation: they still read the same domain name. The browser follows the link, or loads the image, exactly as it did before. It has no way to know the owner changed. Search engines and link-checking tools generally don't either, since the domain still resolves and still answers requests. Security researchers call this broken link hijacking: taking over an abandoned address that other sites still point to.

A documented case came to light in 2022. A free web marketing and analytics service was discontinued in December 2014, and the domain behind its tracking script, `tracker.web-cockpit.jp`, lapsed. Years later, attackers registered the abandoned domain and replaced the script, a library called Cockpit, with one that collected email addresses and payment card details. Every store that still had the old script tag in its code started running the new version. Researchers at Jscrambler found more than 40 e-commerce sites compromised this way, as reported by [Help Net Security](https://www.helpnetsecurity.com/2022/12/06/expired-domain-web-skimming/). Stealing payment data with a script planted in a checkout page is called web skimming, or a Magecart attack, a name that comes from the Magento shopping carts these attacks first targeted. In this case the expired domain was the delivery route.

A larger case followed in 2024, through a sale instead of a lapse. The `polyfill.io` domain served a popular JavaScript library, and in February 2024 it was sold to a company called Funnull. That June, the security firm [Sansec reported](https://sansec.io/research/polyfill-supply-chain-attack) that the domain had begun injecting malware that redirected mobile visitors to scam sites. More than 100,000 sites were still loading the script, according to [BleepingComputer](https://www.bleepingcomputer.com/news/security/polyfillio-javascript-supply-chain-attack-impacts-over-100k-sites/). Nothing expired here, but the mechanism is the same: the sites trusted a domain, and the domain's owner changed.

## How this affects your system

Technically, the risk depends on what your site uses the old domain for.

- **A plain outbound link** (an `<a href>` to an article or resource) sends a visitor to whatever the new owner has put there, if they click it. The visitor leaves your site, so the exposure is limited to that click.
- **A hotlinked image** (an `<img src>` pointing at the old domain) is worse. The new owner can swap the file at that exact URL, and the image on your page changes, with no edit to your own site. It could become anything: unrelated content, an inappropriate image, or a tracking pixel that logs who viewed your page and when.
- **A hotlinked script or stylesheet** is the serious case. If any page still loads JavaScript or CSS from a domain that changes hands, the new owner can serve code that runs inside your page, in your visitors' browsers, with your domain in the address bar. That is functionally the same outcome as the cross-site scripting flaw in [the second post in this series](/blog/cross-site-scripting-a-hidden-note-in-plain-sight/), reached through a dependency instead of an input field.
- **DNS records pointing at a decommissioned third-party service** are a related but distinct risk, usually called subdomain takeover. If a subdomain's DNS still points at, say, a cloud hosting slot your business shut down, someone else can claim that same slot on the provider and serve content under your own subdomain.
- **An old domain still used for account recovery** matters even if your site never links to it. If a password reset or two-factor code for any of your accounts still goes to an email address at that old domain, whoever controls the domain now can receive it.

### Where a Content Security Policy helps, and where it stops

Picture Maria, who runs an online kitchenware shop. Maria is made up, but the sequence of events follows the Cockpit case above.

A few years ago, her developer added a chat widget from a small vendor. To make it work, every page of the shop loads a script from the vendor's website.

Her developer is careful. The shop has a guest list, a setting called a Content Security Policy (CSP), that tells each visitor's browser which websites the shop may load code from. The browser turns away anything that isn't on the list. The developer adds the chat vendor to it, which is the right call at the time.

Two years later, Maria switches to a different chat tool. The widget disappears from her pages, but nobody removes the line of code that loads the old script, or the vendor's name from the guest list. Nothing breaks, so nobody notices.

Then the old vendor goes out of business and its domain lapses. A stranger registers it and puts a new file at the exact address where the chat script used to live. This file copies whatever customers type into the checkout form.

The next customer opens Maria's checkout page. The browser finds the old line of code and checks the guest list. The vendor's name is on it, so the browser loads the file and runs it. Maria changed nothing that day, and her customers' card numbers are going to a stranger.

The guest list worked exactly as written. It checks the name at the door, and it has no way to know that someone new is using that name. If the vendor had never been on the list, the browser would have refused the file. A CSP blocks websites you never approved. It can't protect you from one you approved that later changed owners.

Two things would have protected Maria:

- **Cleaning up when she dropped the vendor.** Removing the old line of code and the vendor's entry on the guest list would have left the stranger with nothing to use.
- **A tamper seal on the script.** This setting is called Subresource Integrity (SRI). Her developer records a fingerprint of the exact file they approved, and the browser refuses to run the file if it ever changes, even by one character.

For developers: Maria's policy was `script-src 'self' https://chat-vendor.example`. A policy of `script-src 'self'` would have blocked the file, and so would an `integrity` attribute on the script tag. SRI only suits files that are meant to stay the same, so self-hosting the script is often the simpler fix.

Neither a CSP nor SRI helps with the plain-link or recovery-email cases, since those don't involve your page loading anything.

## How this affects your business

For a business owner, the technical detail becomes a handful of plain risks.

- **A script from a hijacked domain can steal what your customers type.** This is the Cockpit case: card numbers and email addresses taken from checkout pages, on stores whose owners had changed nothing. Depending on where you operate, that can mean notifying customers and your payment processor.
- **Your own content can point visitors at something harmful**, without you touching the page. A trusted post on your site can end up sending people to a scam, simply because a link in it still works, aimed at a domain someone else now owns.
- **An image on your site can change without your knowledge.** Nobody reviews old blog posts the way they review new ones, so a swapped image can sit there for a long time before anyone notices.
- **The reputational cost lands on you.** Visitors remember your site sent them somewhere bad. Search engines and security tools can also flag your page for linking to a known-bad destination, which can affect how your site is ranked or warned against.
- **Account recovery tied to an old domain is a quiet, long-lived risk.** It can sit unnoticed for years, until the moment someone tries to reset a password and the old domain's new owner receives it instead of you.

## A safe way to handle it

Domains that are fine today can lapse years from now, so treat this as a recurring check. The first two items need no technical skill. The rest are worth handing to a developer.

- **Review outbound links periodically**, especially in older content nobody revisits. A broken or redirected link is the easy case to spot. A link that still resolves, just to someone else, is the one that's easy to miss.
- **Move account recovery off any domain you no longer actively maintain.** If a password reset or two-factor code could still reach an inbox at an old domain, change it to one you control today.
- **Stop hotlinking images, scripts, or stylesheets from sites you don't control.** Save a copy and serve it from your own site. You also stop depending on that other site staying online.
- **Add Subresource Integrity to any third-party script you keep.** The browser then refuses the file if it ever changes.
- **Keep the list of hosts in your Content Security Policy short, and review it.** Each host on it is trusted for as long as it stays there, whoever owns it. Remove vendors you no longer use.
- **Check your DNS records for ones that still point at services you no longer use.** A stale CNAME record pointing at a shut-down cloud service should be removed.
- **Bring in someone to do a full inventory.** This kind of audit covers your whole footprint (DNS, hosting, old links, recovery settings), and it's easy to miss pieces of it on your own.

## The takeaway

A link doesn't ask who owns the domain at the other end before it loads. It just follows the name. Most of the time that's fine, because most domains keep the same owner for years. The risk shows up in the gap between "we used to work with this business" and "we remembered to clean up every trace of it," and that gap can last a long time before anyone notices.

None of this means every old link is a threat. The domain I found while cleaning up older posts on this site turned out to be fine, still owned by the same person who built it. Checking on a schedule costs little, and it beats assuming a link that worked once still points where you think it does.

## Where to go from here

If your site has grown over several years, through different developers, vendors, or versions of the business, there is a good chance it carries links, images, or DNS records nobody has looked at in a while. The [Website & Hosting Review](/website-hosting-review/) covers exactly that kind of inventory, so these aren't left for someone else to find.
