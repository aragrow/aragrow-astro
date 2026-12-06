---
title: "Architecting Trust, Module 06: The Executive Playbook"
date: "2026-06-15"
modified: "2026-06-15"
author: "David Arago"
categories: ["Blog", "AI Security", "Guide"]
excerpt: "The whole guide assembled into one posture: no single wall, layered defenses that each assume the last one fails, a separation of trust to contain the worst case, and a named owner for the day it goes wrong."
featuredImage: "/images/blog/architecting-trust-executive-playbook.webp"
featuredImageAlt: "Banner, The Executive Playbook: A Posture of Accountability, showing a defense scorecard, input filtering, action limits, isolated data, human authorization, and a named accountable owner."
featuredImageCaption: "No single wall, layered defenses that each assume the last fails, plus a named accountable owner."
order: 8
---
<link rel="stylesheet" href="/styles/blog/architecting-trust-executive-playbook.css">
<aside id="guide-disclaimer">
<p><strong>Before you begin.</strong> I'm David Aragó, and I'm sharing this guide as is, with no guarantees of any kind. Some modules include hands-on labs that ask you to type into live, public chatbots. Never enter real customer data, passwords, or any confidential or personal information while running them. Neither I nor AraGrow LLC accept responsibility for any data loss, or any leakage of personal or confidential information, that results from following this guide or running the labs. By continuing, you accept that you use this guide at your own risk and take full responsibility for anything you enter.</p>
</aside>


<div id="at-m06">
<header class="masthead">
<div class="wrap">
<div class="brand">
<svg class="brand-mark" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 10,88 24,88" fill="#7B1818"/><polygon points="50,10 76,88 90,88" fill="#7B1818"/><rect x="48.5" y="57" width="3" height="13" rx="1.5" fill="#7B1818"/><ellipse cx="50" cy="49" rx="3.5" ry="7.5" fill="#E8B931"/><ellipse cx="44" cy="57" rx="6.5" ry="3" transform="rotate(-35 44 57)" fill="#E8B931"/><ellipse cx="56" cy="57" rx="6.5" ry="3" transform="rotate(35 56 57)" fill="#E8B931"/></svg>
<span class="brand-name">Ara<span>Grow</span></span>
</div>
<div class="masthead-meta">
<a class="back-link" href="/blog/architecting-trust-course">&larr; Guide overview</a><br>
Executive Guide · Part 6 of 7<br>
The Executive Playbook
</div>
</div>
</header>
<div class="cover">
<div class="wrap">
<p class="eyebrow">Module 06</p>
<h1>The Executive Playbook</h1>
<p class="subtitle">Everything so far, assembled into one practical posture: no single wall, layered defenses, and an owner who's accountable when it matters.</p>
<div class="objective">
<p class="kicker">By the end of this module you'll be able to</p>
<ul>
<li>Explain why "defense in depth," not one perfect fix, is the only honest way to secure AI.</li>
<li>Name the layers you should expect in any serious AI deployment, and where each one fits.</li>
<li>Put a name to who owns AI risk, and what happens the day something goes wrong.</li>
</ul>
</div>
</div>
</div>
<section>
<div class="wrap">
<p class="kicker">Explainer · the mindset that ties it together</p>
<h2>No single wall, only layers</h2>
<p>By now the pattern is unmistakable. The AI can't tell instructions from data (Module 01). The attacks are made of words and top every risk list (Module 02). You can't filter them out reliably (Module 03). And the moment AI can act, the stakes turn financial and legal (Module 04). There is no one fix that makes all of this go away. Anyone who sells you that fix is selling the risk.</p>
<p>So serious teams stop looking for a wall and start building <strong>layers</strong>, the security discipline called <em>defense in depth.</em> Each layer assumes the one before it will eventually fail, and exists to contain the damage when it does. A filter might catch the lazy attacks; if one slips through, least-privilege limits what it can reach; if it reaches something, a human gate stops the irreversible action; if something still happens, monitoring catches it and governance owns the response. No layer is perfect. The <em>stack</em> is what keeps you safe.</p>
<p>This isn't pessimism; it's the standard every other part of your business already meets. Why insist on it here? Because of a hard truth about security math:</p>
<div class="standard">
<p>"In application security, 99% is a failing grade."</p>
<cite>Simon Willison, who coined the term "prompt injection"</cite>
</div>
<p>A spam filter that misses 1% is a minor annoyance. A security control that fails 1% of the time is a disaster, because an attacker simply tries a hundred times. That's why you can never rest the whole defense on a single probabilistic check: a filter, a clever prompt rule, "the model is well-behaved." Each is a useful layer and a terrible foundation. You design so that being wrong 1% of the time is <em>survivable</em>, not catastrophic.</p>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Explainer · the playbook itself</p>
<h2>The layers to expect, and demand</h2>
<p>Here is the whole guide as a single picture. Read it from the threat at the top down to what you're protecting at the bottom. Each band is a layer you should expect in any serious deployment, and each maps to one of the questions you've been carrying since the introduction.</p>
<figure class="figure">
<div class="depth">
<div class="threat">⚠ &nbsp;The threat: a hostile instruction, typed or hidden in content</div>
<div class="layer"><span class="l-t">Governance &amp; ownership</span><span class="l-n">A named owner, a policy for what AI may touch, an incident plan</span></div>
<div class="layer"><span class="l-t">Monitoring &amp; logging</span><span class="l-n">Records of what the AI saw and did, so you can detect and investigate</span></div>
<div class="layer"><span class="l-t">Filters &amp; guardrails</span><span class="l-n">A speed bump for lazy attacks, never the wall</span></div>
<div class="layer"><span class="l-t">Isolate untrusted input <span class="q">Q2</span></span><span class="l-n">Separate outside content from privileged action (see below)</span></div>
<div class="layer"><span class="l-t">Limit what it can see <span class="q">Q1</span></span><span class="l-n">Least data: the AI reaches only what its job needs</span></div>
<div class="layer"><span class="l-t">Limit what it can do <span class="q">Q3</span></span><span class="l-n">Least privilege: read over write, no powers it doesn't need</span></div>
<div class="layer"><span class="l-t">Human-in-the-loop <span class="q">Q4</span></span><span class="l-n">A person confirms the high-stakes, irreversible actions</span></div>
<div class="layer"><span class="l-t">Continuous measurement</span><span class="l-n">Evals &amp; groundedness checks catch quality drift (Module 05)</span></div>
<div class="asset">Your data, your money, your reputation</div>
</div>
<p class="figcap">Defense in depth: every layer assumes the one above it can fail. The threat has to beat all of them; you only need most of them to hold.</p>
</figure>
<p class="ci-784e591">Notice what this does to the vendor conversation. Instead of asking the unanswerable "is it safe?", you can ask "show me your layers." A serious answer walks down this stack. A weak answer names one band, usually the filter, and stops. The number of layers a vendor can describe is a fast, reliable read on how seriously they've thought about your risk. Not every deployment needs every layer at full depth (a read-only internal helper isn't a payments agent) but any credible vendor should be able to speak to access control, change management, and what happens after an incident, not just content filtering.</p>
<div class="precise">
<span class="tag">Layers only count if they fail differently</span>
<p>One caution about the stack: layers help only when they fail <em>independently.</em> Two content filters running the same underlying model are barely two layers: the prompt that fools one tends to fool the other, so they fail together. The controls worth adding are the ones that fail in a different way from what you already have: a human approval, network segmentation, a separate enforcement service. When you count a vendor's layers, or your own, count the <em>diverse</em> ones, not repeats of the same idea.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Explainer · the gold-standard layer</p>
<h2>Separation of trust: never let the dangerous input drive the powerful hand</h2>
<p>One layer deserves a closer look, because it's the most direct answer to the lethal trifecta. The idea, sometimes called the <strong>dual-LLM</strong> or "separation of trust" pattern, is to split the work between two AIs that don't trust each other.</p>
<p>One AI is <strong>powerful but sheltered</strong>: it can use tools and touch private data, but it never reads raw untrusted content directly. The other is <strong>exposed but powerless</strong>: it handles the messy outside content, the emails, documents, web pages, but has no tools and no access to anything sensitive. The two communicate only through a narrow, controlled channel. A poisoned document can hijack the powerless reader all it likes; that reader has nothing worth stealing and no buttons to press.</p>
<div class="analogy">
<p><b>The analogy.</b> Think of bomb disposal. One specialist examines the suspicious package from behind shielding and relays only careful, structured observations. The operator with the tools acts on those observations but never touches the package directly. Neither person alone can be both tricked <em>and</em> dangerous. That separation is the whole point.</p>
</div>
<p>You don't need to build this yourself. You need to recognize it as the strongest structural defense available, and to ask any vendor a pointed version of it: <strong>"When your AI reads untrusted content, what stops that content from directly driving the parts that have access and can take action?"</strong> A thoughtful answer describes some form of separation. A blank stare tells you the trifecta is wide open.</p>
<div class="precise">
<span class="tag">Separation isn't a silver bullet</span>
<p>Two cautions before you treat this as a finish line. The separation only holds if the boundary between the two AIs is carefully designed: if the powerful, sheltered side acts on a summary that still carries the attacker's instructions, the injection simply rides across the channel. That's why the interface between them matters as much as the split itself: structured, validated, tightly defined messages rather than free-flowing text. And in real systems untrusted content can sneak into privileged places through side doors, logs, debug output, a monitoring dashboard someone reads. Making sure the powerful side <em>truly</em> never touches raw outside data takes deliberate threat modeling, not just two boxes on a diagram.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Your P&amp;L</p>
<h2>Someone has to own the day it goes wrong</h2>
<div class="pl">
<span class="tag">The business stake</span>
<p>Layers are technical; ownership is not. The most common failure in AI risk isn't a missing filter; it's that <em>no one is accountable for the system as a whole.</em> The model is the vendor's, the data is IT's, the use case is a business unit's, and when something breaks, everyone points sideways. The fix costs nothing but a decision: name a person who owns AI risk, give them the authority to say "not yet," and make sure there's a written plan for the day an AI sends the wrong thing or invents the wrong fact. In a larger organization that "person" can be a role or a small governance council rather than one individual; what matters is that they hold real authority over deployment decisions and a mandate to coordinate security, evaluation, and incident response.</p>
<p>This is also where the cheapest-insurance argument peaks. Governance, a clear policy on what data and actions AI may touch, a vendor contract that includes the right to see evaluations, and a simple incident playbook, is a few meetings. The alternative is improvising those answers in public, after the incident, with a customer or a regulator watching. Match the weight to the risk: a small, low-stakes deployment can run on a one-page policy and a checklist, while a regulated or high-impact use earns formal review, audits, and board-level visibility. Build the boring layer now.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Evidence file</p>
<h2>The people building these systems say there's no silver bullet</h2>
<div class="case">
<span class="tag">Public statements · 2025</span>
<h3>When the vendors themselves concede the point</h3>
<p class="meta">OpenAI · the UK's National Cyber Security Centre</p>
<p>You don't have to take a consultant's word that prompt injection can't be fully solved. In late 2025, as AI assistants gained the ability to browse and act on the open web, OpenAI stated plainly that prompt injection is unlikely to ever be completely eliminated, comparing it to scams and social engineering, which we manage but never "solve." Around the same time, the UK's national cyber agency warned that these attacks against generative AI may never be fully mitigated. Permanent, though, is not the same as unmanageable: better architectures, tooling, and monitoring can drive the risk down a great deal. The message is realism about a residual that never quite reaches zero, not fatalism.</p>
<p>This is the strongest possible support for everything in this module. When the companies with the most to gain from claiming "we fixed it" instead tell you the problem is permanent, the conclusion is clear: stop waiting for the fix, and build for containment. Reducing and managing the risk, with layers, separation, human gates, and governance, isn't the cautious option. It's the only honest one.</p>
<div class="takeaway">
<b>Why this closes the case.</b> The goal of AI security was never a perfect system; it doesn't exist, and its makers say so. The goal is a system whose failures are small, contained, and recoverable. That's a posture you can build today, and it's exactly what the playbook above describes.
</div>
<p class="source">Sources: OpenAI public statements on prompt injection and the ChatGPT "agent mode" browser, December 2025 (reported by Fortune and others); UK National Cyber Security Centre guidance on prompt injection, 2025. The "99% is a failing grade" standard: Simon Willison.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Labs · run these yourself</p>
<h2>Build your stack, name your owner</h2>
<p>These three labs turn the playbook into something you can actually hand to a team. Do them on a real or planned AI deployment.</p>
<div class="lab">
<span class="tag">Lab 1 · worksheet</span>
<h3>Build your defense stack</h3>
<p class="time">~8 minutes · a real or planned AI tool</p>
<p class="ci-bec1970">Walk down the layers from the diagram. For each, write "have it," "partial," or "missing":</p>
<ul class="checklist">
<li><b>Limit what it can see</b>: does it reach only the data its job needs?</li>
<li><b>Limit what it can do</b>: read-only where possible; no unused powers?</li>
<li><b>Isolate untrusted input</b>: is outside content kept away from privileged action?</li>
<li><b>Human-in-the-loop</b>: is a person required for the irreversible actions?</li>
<li><b>Filters / guardrails</b>: present, but treated as a speed bump, not the wall?</li>
<li><b>Monitoring &amp; logging</b>: can you see later what it saw and did?</li>
<li><b>Continuous measurement</b>: are quality and groundedness tracked over time?</li>
<li><b>Governance</b>: named owner, data/action policy, incident plan?</li>
</ul>
<div class="watch"><b>How to read it:</b> every "missing" is a single point of failure. You don't need all eight to be perfect; you need enough that no one failure reaches the bottom of the diagram. Two or three "missing" in the lower layers (data, privilege, human gate) is where the real exposure usually hides.</div>
</div>
<div class="lab">
<span class="tag">Lab 2 · two-minute exercise</span>
<h3>Find your single point of failure</h3>
<p class="time">~3 minutes · no tools needed</p>
<p class="ci-4dacb1e">List everything your AI plan is relying on <em>alone</em> to keep it safe: a vendor's filter, a system prompt that says "never do X," the belief that "our model is well-behaved." For each one, apply the 99% standard: <strong>assume it fails once in a hundred times. What's the next layer that catches it?</strong> If your honest answer for any item is "nothing," you've just found the most important thing to fix before launch, and it's almost always cheaper to add the layer than to survive the failure.</p>
</div>
<div class="lab">
<span class="tag">Lab 3 · governance worksheet</span>
<h3>Name the owner</h3>
<p class="time">~5 minutes · keep this one</p>
<p class="ci-bec1970">Answer these five out loud with your team. Blank answers are the deliverable; they're your to-do list:</p>
<ul class="checklist">
<li><b>Who owns AI risk here, by name, with authority to pause a launch?</b></li>
<li><b>What is our written policy on what data and actions AI may touch?</b></li>
<li><b>What happens in the first hour after an AI does something wrong?</b></li>
<li><b>What do our vendor contracts say about evaluations and liability?</b></li>
<li><b>Which decisions or outputs always get a human's eyes before they go out?</b></li>
</ul>
<div class="watch"><b>How to read it:</b> if you can't answer the first question with a person's name, start there. Everything else in this guide is technique; this is the layer that makes the techniques actually happen.</div>
</div>
</div>
</section>
<section>
<div class="wrap">
<div class="tieback">
<p class="kicker">Your four questions, completed</p>
<p>The framework you've carried since the introduction is now a working system. <b>What it can see, whose instructions reach it, what it can do, where a human approves</b>, each maps to a layer in the stack, wrapped in measurement and governance. Those four axes are the backbone, not the whole of the job (evaluation quality, logging, and compliance still sit across the top of them) but they're the stable structure every other concern hangs from. You can walk into any AI conversation and run it. Module 07 makes it concrete one last time: a short self-assessment that scores a real deployment and points you to your safe next step.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Plain-language glossary</p>
<h2>The terms from this module</h2>
<div class="glossary">
<dl>
<dt>Defense in depth</dt>
<dd>Multiple independent layers of protection, so a failure in one is caught by the next. The core security posture for AI.</dd>
<dt>Single point of failure</dt>
<dd>Anything you're relying on alone. If it fails, nothing else catches it, the thing to hunt down and back up.</dd>
<dt>Separation of trust (dual-LLM)</dt>
<dd>Splitting work so the AI exposed to untrusted content has no power, and the AI with power never reads untrusted content directly.</dd>
<dt>Trust boundary</dt>
<dd>The line between content you control and content you don't. Crossing it is where injection happens.</dd>
<dt>Governance</dt>
<dd>The human layer: a named owner, a policy for what AI may touch, vendor accountability, and an incident plan.</dd>
<dt>Incident response</dt>
<dd>Your pre-written plan for the first hour after an AI does something wrong. Cheaper to write than to improvise.</dd>
</dl>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Check · lock in the one thing that matters</p>
<h2>Three quick questions</h2>
<p>Pick an answer for each, then check the key below.</p>
<div class="check">
<ol class="quiz">
<li>
<p class="q">What does "defense in depth" mean for an AI system?</p>
<ul class="opts">
<li data-k="A">Using the single most advanced AI model available.</li>
<li data-k="B">Stacking multiple independent layers, each assuming the one before it can fail, so no single failure reaches your data.</li>
<li data-k="C">Hiding the AI deep inside your network.</li>
</ul>
</li>
<li>
<p class="q">Why is a 99%-effective security control considered a failing grade?</p>
<ul class="opts">
<li data-k="A">Because 99% is a low score in school.</li>
<li data-k="B">Because an attacker simply retries; a 1% gap is reliably exploitable, so no single probabilistic check can be the whole defense.</li>
<li data-k="C">Because customers expect 100% uptime.</li>
</ul>
</li>
<li>
<p class="q">The "separation of trust" (dual-LLM) pattern works by...</p>
<ul class="opts">
<li data-k="A">running two copies of the same AI for speed.</li>
<li data-k="B">keeping the AI that reads untrusted content powerless, and the AI with tools and data access away from raw untrusted content, so nothing is both trickable and dangerous.</li>
<li data-k="C">asking the user to approve every message twice.</li>
</ul>
</li>
</ol>
<div class="answerkey">
<span class="tag">Answer key</span>
<p><b>1. Answer: B.</b> There's no perfect wall. You combine least data, least privilege, human gates, monitoring, measurement, and governance so the damage is contained when any one layer fails.</p>
<p><b>2. Answer: B.</b> Attackers aren't limited to one try. That's why you never rest the defense on a single filter or prompt rule, and instead design so a 1% failure is survivable, not catastrophic.</p>
<p><b>3. Answer: B.</b> A poisoned input can hijack the powerless reader, but that reader can't reach data or take actions. It's the most direct structural answer to the lethal trifecta.</p>
</div>
</div>
</div>
</section>
<div class="at-foot">
<div class="wrap">
<div class="recap">
<p class="kicker">The one line to remember</p>
<p>There's no single fix; its makers say so. Stack independent layers, keep dangerous input away from real power, and <em>name the person who owns the day it goes wrong.</em></p>
</div>
<div class="nav">
<a class="prev" href="/blog/architecting-trust-measuring-trust">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" stroke="#5c5851" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
Previous: Module 05
</a>
<a class="next" href="/blog/architecting-trust-readiness-assessment">Next: Module 07, Readiness Self-Assessment
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="#5a1212" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
</a>
</div>
<div class="foot-meta">
<div class="brand"><span class="brand-name">Ara<span>Grow</span></span></div>
Architecting Trust: An Executive's Guide to AI Risk &amp; Readiness · Module 06 of 7<br>
Prepared by AraGrow LLC · David Aragó, Fractional CTO · Minneapolis · Bilingual EN / ES
</div>
</div>
</div>
</div>
