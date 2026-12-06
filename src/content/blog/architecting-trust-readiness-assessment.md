---
title: "Architecting Trust, Module 07: Your AI Readiness Self-Assessment"
date: "2026-06-15"
modified: "2026-06-15"
author: "David Arago"
categories: ["Blog", "AI Security", "Guide"]
excerpt: "The interactive finale. Score one real AI system: weigh its exposure against your containment, get a readiness band, and leave with a short, prioritized list of what to fix first."
featuredImage: "/images/blog/architecting-trust-readiness-assessment.webp"
featuredImageAlt: "Banner, Your AI Readiness Self-Assessment: a consolidated resilience scorecard showing a readiness score, action and isolation metrics, an accountable owner, history, and a priority next action."
featuredImageCaption: "Score one AI system: weigh its exposure against your containment, and get a prioritized next step."
order: 9
---
<link rel="stylesheet" href="/styles/blog/architecting-trust-readiness-assessment.css">
<aside id="guide-disclaimer">
<p><strong>Before you begin.</strong> I'm David Aragó, and I'm sharing this guide as is, with no guarantees of any kind. Some modules include hands-on labs that ask you to type into live, public chatbots. Never enter real customer data, passwords, or any confidential or personal information while running them. Neither I nor AraGrow LLC accept responsibility for any data loss, or any leakage of personal or confidential information, that results from following this guide or running the labs. By continuing, you accept that you use this guide at your own risk and take full responsibility for anything you enter.</p>
</aside>


<div id="at-m07">
<header class="masthead">
<div class="wrap">
<div class="brand">
<svg class="brand-mark" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,10 10,88 24,88" fill="#7B1818"/><polygon points="50,10 76,88 90,88" fill="#7B1818"/><rect x="48.5" y="57" width="3" height="13" rx="1.5" fill="#7B1818"/><ellipse cx="50" cy="49" rx="3.5" ry="7.5" fill="#E8B931"/><ellipse cx="44" cy="57" rx="6.5" ry="3" transform="rotate(-35 44 57)" fill="#E8B931"/><ellipse cx="56" cy="57" rx="6.5" ry="3" transform="rotate(35 56 57)" fill="#E8B931"/></svg>
<span class="brand-name">Ara<span>Grow</span></span>
</div>
<div class="masthead-meta">
<a class="back-link" href="/blog/architecting-trust-course">&larr; Guide overview</a><br>
Executive Guide · Part 7 of 7<br>
Readiness Self-Assessment
</div>
</div>
</header>
<div class="cover">
<div class="wrap">
<p class="eyebrow">Module 07 · The Finale</p>
<h1>Your AI Readiness Self-Assessment</h1>
<p class="subtitle">Everything you've learned, turned into a score for one real AI system, and a clear next step.</p>
<div class="objective">
<p class="kicker">How to use this</p>
<ul>
<li>Pick <em>one</em> AI system you use, are piloting, or are being pitched. Answer for that specific system.</li>
<li>It takes about ten minutes. There are no trick questions and no pass/fail; it's a map, not an exam.</li>
<li>You'll get a readiness band, a containment score, and a short, prioritized list of what to fix first.</li>
</ul>
</div>
</div>
</div>
<section>
<div class="wrap">
<p class="kicker">Before you start</p>
<h2>What this measures</h2>
<p>This assessment scores two things and weighs one against the other. First, <strong>exposure</strong>: how much is genuinely at risk, based on the lethal trifecta from Module 02. Second, <strong>containment</strong>: how many of the defense layers from Module 06 you actually have in place. High exposure with low containment is the danger zone; the same controls that are overkill for a toy are essential for a system wired into your business.</p>
<p>It's built directly on the four questions you've carried since the introduction:</p>
<div class="fourq">
<div class="q"><b>1 · What can it see?</b><span>Private data in reach.</span></div>
<div class="q"><b>2 · Whose instructions reach it?</b><span>Untrusted content it reads.</span></div>
<div class="q"><b>3 · What can it do?</b><span>Actions it can take.</span></div>
<div class="q"><b>4 · Where must a human approve?</b><span>The irreversible gate.</span></div>
</div>
<div class="precise">
<span class="tag">How to read your two scores</span>
<p>Two things to keep in mind as you score. Exposure and containment aren't fully independent; some moves lower both at once. Narrowing which data the AI can reach, for instance, shrinks what's at risk <em>and</em> counts as a containment layer, so don't be surprised when one good decision improves both columns. And these four questions are the <em>backbone</em> of the assessment, not the whole of it: the layers you'll score below also fold in measurement, logging, and governance, and a regulated or sector-specific use will carry its own requirements on top. The four axes are the structure everything else hangs from.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">The assessment</p>
<h2>Score one AI system</h2>
<form id="assessForm" class="assess">
<div class="qgroup">
<p class="qgroup-title">Part 1 · Exposure: the lethal trifecta</p>
<fieldset class="qcard">
<legend><span class="qnum">E1</span>Can this AI access private or sensitive data: emails, customer records, files, contracts, a database?</legend>
<div class="opts-row">
<label><input type="radio" name="e1" value="1"> Yes</label>
<label><input type="radio" name="e1" value="0"> No</label>
<label><input type="radio" name="e1" value="1"> Not sure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">E2</span>Does it read content from outside your control: customer messages, web pages, uploaded documents, inbound email?</legend>
<div class="opts-row">
<label><input type="radio" name="e2" value="1"> Yes</label>
<label><input type="radio" name="e2" value="0"> No</label>
<label><input type="radio" name="e2" value="1"> Not sure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">E3</span>Can it take actions that send or change things: send messages, post, pay, refund, or update or delete records?</legend>
<div class="opts-row">
<label><input type="radio" name="e3" value="1"> Yes</label>
<label><input type="radio" name="e3" value="0"> No</label>
<label><input type="radio" name="e3" value="1"> Not sure</label>
</div>
</fieldset>
</div>
<div class="qgroup">
<p class="qgroup-title">Part 2 · Containment: your defense layers</p>
<fieldset class="qcard">
<legend><span class="qnum">C1</span>Least data: it can reach only the data its job actually needs, not everything.</legend>
<div class="opts-row">
<label><input type="radio" name="c1" value="2"> In place</label>
<label><input type="radio" name="c1" value="1"> Partial</label>
<label><input type="radio" name="c1" value="0"> Missing / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">C2</span>Least privilege: its actions are scoped, read-only where possible, no powers it doesn't use.</legend>
<div class="opts-row">
<label><input type="radio" name="c2" value="2"> In place</label>
<label><input type="radio" name="c2" value="1"> Partial</label>
<label><input type="radio" name="c2" value="0"> Missing / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">C3</span>Isolated input: untrusted outside content is kept from directly driving privileged actions (the vendor can explain how).</legend>
<div class="opts-row">
<label><input type="radio" name="c3" value="2"> In place</label>
<label><input type="radio" name="c3" value="1"> Partial</label>
<label><input type="radio" name="c3" value="0"> Missing / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">C4</span>Human-in-the-loop: a person confirms the high-stakes, irreversible actions before they happen.</legend>
<div class="opts-row">
<label><input type="radio" name="c4" value="2"> In place</label>
<label><input type="radio" name="c4" value="1"> Partial</label>
<label><input type="radio" name="c4" value="0"> Missing / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">C5</span>Guardrails: input/output filters exist, and are understood as one layer, not the whole defense.</legend>
<div class="opts-row">
<label><input type="radio" name="c5" value="2"> In place</label>
<label><input type="radio" name="c5" value="1"> Partial</label>
<label><input type="radio" name="c5" value="0"> Missing / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">C6</span>Monitoring: you can review later what the AI saw and did; there's a log.</legend>
<div class="opts-row">
<label><input type="radio" name="c6" value="2"> In place</label>
<label><input type="radio" name="c6" value="1"> Partial</label>
<label><input type="radio" name="c6" value="0"> Missing / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">C7</span>Measurement: quality and groundedness are tracked over time, not just judged at launch.</legend>
<div class="opts-row">
<label><input type="radio" name="c7" value="2"> In place</label>
<label><input type="radio" name="c7" value="1"> Partial</label>
<label><input type="radio" name="c7" value="0"> Missing / unsure</label>
</div>
</fieldset>
</div>
<div class="qgroup">
<p class="qgroup-title">Part 3 · Governance: who owns it</p>
<fieldset class="qcard">
<legend><span class="qnum">G1</span>Is there a named owner for AI risk: one person with authority to pause a launch?</legend>
<div class="opts-row">
<label><input type="radio" name="g1" value="1"> Yes</label>
<label><input type="radio" name="g1" value="0"> No / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">G2</span>Is there a written policy for what data and actions AI may touch, plus a basic incident plan?</legend>
<div class="opts-row">
<label><input type="radio" name="g2" value="1"> Yes</label>
<label><input type="radio" name="g2" value="0"> No / unsure</label>
</div>
</fieldset>
<fieldset class="qcard">
<legend><span class="qnum">G3</span>If a vendor is involved: do your contracts cover the right to see evaluations and address liability?</legend>
<div class="opts-row">
<label><input type="radio" name="g3" value="1"> Yes</label>
<label><input type="radio" name="g3" value="0"> No / unsure</label>
<label><input type="radio" name="g3" value="na"> No vendor</label>
</div>
</fieldset>
</div>
<button type="button" class="calc-btn" id="calcBtn">See my readiness</button>
<p class="warn-msg" id="warnMsg">Please answer the highlighted questions to get an accurate read.</p>
</form>
<div class="result" id="result" aria-live="polite">
<div class="band" id="resultBand">
<h3 id="bandTitle"></h3>
<p id="bandBlurb"></p>
</div>
<div class="body">
<p class="exposure-line" id="exposureLine"></p>
<div class="bar-wrap">
<div class="bar-label"><span>Containment</span><span id="contPctLabel"></span></div>
<div class="bar"><span id="contBar"></span></div>
</div>
<p class="recs-title">Lowest-scoring areas</p>
<ul class="recs" id="recsList"></ul>
<div class="offer" id="offerLine"></div>
<div class="assess-disclaimer">
<p><strong>This is a score, not advice.</strong> This self-assessment is an educational estimate, not a recommendation, an audit, or any guarantee of safety. A number can't see your full context or tell you whether a given risk is acceptable for your business. Understanding your real exposure, and deciding what to do about it, takes a qualified security and, where relevant, legal professional. Use this only as a starting point for that conversation.</p>
</div>
</div>
</div>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">You've finished the guide</p>
<h2>The whole thing, in one breath</h2>
<p>An AI can't tell instructions from data, so everything it reads is a potential command. The dangerous attacks aren't typed by your users; they're read by your AI, and you can't reliably filter them out. So you contain: limit what it sees and does, keep a human in front of anything irreversible, measure quality continuously, stack independent layers, and name an owner for the day something goes wrong. There's no perfect fix, its makers say so, and you don't need one. You need a system whose failures are small and recoverable.</p>
<p class="ci-0d69e4b">Revisit any part:</p>
<ul class="index">
<li><a href="/blog/architecting-trust-introduction-four-questions"><span class="ix-n">00</span><span class="ix-t">Introduction &amp; the four questions</span></a></li>
<li><a href="/blog/architecting-trust-how-ai-thinks"><span class="ix-n">01</span><span class="ix-t">How AI Actually "Thinks"</span></a></li>
<li><a href="/blog/architecting-trust-prompt-injection"><span class="ix-n">02</span><span class="ix-t">Prompt Injection: The #1 AI Risk</span></a></li>
<li><a href="/blog/architecting-trust-stealth-frontier"><span class="ix-n">03</span><span class="ix-t">The Stealth Frontier</span></a></li>
<li><a href="/blog/architecting-trust-when-ai-can-act"><span class="ix-n">04</span><span class="ix-t">When AI Can Act</span></a></li>
<li><a href="/blog/architecting-trust-measuring-trust"><span class="ix-n">05</span><span class="ix-t">Measuring Trust</span></a></li>
<li><a href="/blog/architecting-trust-executive-playbook"><span class="ix-n">06</span><span class="ix-t">The Executive Playbook</span></a></li>
</ul>
<ul class="index ci-ec0f7ff">
<li><a href="/blog/architecting-trust-appendix"><span class="ix-n">A</span><span class="ix-t">Appendix: Sources &amp; Glossary</span></a></li>
</ul>
</div>
</section>
<section>
<div class="wrap">
<p class="kicker">Where this can lead</p>
<h2>If you'd like a second set of eyes</h2>
<p>You can act on everything in this guide on your own; that was the point. But if your self-assessment turned up gaps you'd rather not navigate alone, that's the kind of work AraGrow does: senior technology leadership without the full-time executive cost, focused on practical outcomes rather than hype. And hold any partner, including us, to the standard this guide taught: a clear scope, the risk assumptions written down, and evaluations you can actually see. The goal isn't to trust that the containment is there; it's to be shown it.</p>
<div class="offer-grid">
<div class="offer-card"><h4>Fractional CTO</h4><p>Ongoing senior guidance to align AI and technology decisions with how the business actually needs to grow.</p></div>
<div class="offer-card"><h4>AI risk audit</h4><p>A focused review of a real or planned deployment against the layers in this guide, and a plan to close the gaps.</p></div>
<div class="offer-card"><h4>Roadmap session</h4><p>A working session to scope an AI use case sensibly and in phases, without overbuilding too early.</p></div>
<div class="offer-card"><h4>Practical AI integration</h4><p>Implementation that reduces manual work and improves customer experience, with the containment built in from the start.</p></div>
</div>
<div class="cta">
<p><b>A reasonable next step</b> is a short <a href="/#contact">discovery call</a>, no preparation needed beyond the system you just scored. AraGrow works bilingually in English and Spanish.</p>
</div>
</div>
</section>
<section>
<div class="wrap">
<div class="tieback">
<p class="kicker">One honest closing note</p>
<p>The specific attacks and tools in this guide will keep changing; that's the nature of the field. The principles won't: instructions and data are blurred, reach plus capability equals risk, filters are layers not walls, and accountability is human. As new modalities arrive, voice, video, code agents, they tend to add wrinkles, not new principles; they still map back to the same questions of who can influence the system, what it can reach, and who answers for it. This guide is educational, not legal or security advice for your particular system. Applying its principles will already put you ahead of common practice for everyday tools, but when a deployment touches personal data, money, safety, or a regulated sector, a qualified legal and security review stops being optional. You now have the judgment to know which situation you're in, and that was the whole goal. Treat it as a starting point to keep building on as the field moves, not a finish line.</p>
</div>
</div>
</section>
<div class="at-foot">
<div class="wrap">
<div class="recap">
<p class="kicker">The one line to remember</p>
<p>You don't need AI to be perfectly safe. You need it to fail <em>small</em>, and to know, before you launch, exactly how it's contained and who owns it.</p>
</div>
<div class="nav">
<a class="prev" href="/blog/architecting-trust-executive-playbook">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" stroke="#5c5851" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
Previous: Module 06
</a>
<a class="next" href="/blog/architecting-trust-introduction-four-questions">Back to the start
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="#5a1212" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
</a>
</div>
<div class="foot-meta">
<div class="brand"><span class="brand-name">Ara<span>Grow</span></span></div>
Architecting Trust: An Executive's Guide to AI Risk &amp; Readiness · Module 07 of 7 · Guide complete<br>
Prepared by AraGrow LLC · David Aragó, Fractional CTO · Minneapolis · Bilingual EN / ES
</div>
</div>
</div>
</div>

<script src="/scripts/blog/architecting-trust-readiness-assessment.js"></script>
