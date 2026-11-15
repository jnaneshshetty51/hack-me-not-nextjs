"use client";

import { FormEvent, useState } from "react";

const services = [
  ["01", "Account recovery", "A calm route through lost access, compromised accounts, and confusing recovery paths."],
  ["02", "Digital background checks", "Lawful, consent-based research that turns a scattered digital picture into practical context."],
  ["03", "Website security audits", "Authorized reviews to identify the weak points worth fixing before they become a problem."],
  ["04", "Scam investigation", "Structured evidence, clear timelines, and sensible next steps when something feels wrong."],
  ["05", "Workflow automation", "Less busywork, fewer handoffs, and digital systems that leave your team room to think."],
  ["06", "Crypto transaction tracing", "A clear view of transaction paths and evidence for your own records or next action."]
];

const faqs = [
  ["What happens in a free assessment?", "We listen, ask the right questions, and tell you whether there is a sensible path forward. It is a conversation, not a sales ambush."],
  ["Can you guarantee an account recovery or funds return?", "No. Platforms, banks, exchanges, and other third parties control some outcomes. We are clear about what we can do, what we cannot control, and the evidence or next steps you will receive."],
  ["How are projects priced?", "After the assessment, you receive a defined scope, a fixed quote, and a realistic timeline. A proposed 50% deposit starts the agreed work."],
  ["Is this service discreet?", "Yes. We use a need-to-know approach and plain-language communication. We only take on work that is lawful, ethical, and appropriately authorised."],
];

function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return (
    <main>
      <div className="announcement"><span className="pulse" /> Discreet help for sensitive digital problems <a href="#assessment">Start with a free assessment <Arrow /></a></div>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="logo" href="#top" aria-label="Hack Me Not home"><span>HM</span> HACK <i>ME NOT</i></a>
        <div className="nav-links"><a href="#services">Services</a><a href="#approach">Approach</a><a href="#faq">FAQ</a></div>
        <a className="nav-cta" href="#assessment">Book an assessment <Arrow /></a>
      </nav>

      <section id="top" className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span /> THE DIGITAL FIXER</p>
          <h1>When digital<br />gets <em>complicated,</em><br />get it handled.</h1>
          <p className="lede">Expert problem-solving for individuals and small businesses facing sensitive, confusing, or time-consuming technology issues.</p>
          <div className="hero-actions"><a className="button primary" href="#assessment">Free assessment <Arrow /></a><a className="text-link" href="#services">Explore services <span>↓</span></a></div>
          <div className="hero-notes"><span>Clear scope</span><span>Fixed quote</span><span>Agreed timeline</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract digital protection illustration">
          <div className="orb orb-a" /><div className="orb orb-b" />
          <div className="case-card"><div className="case-top"><span className="mini-mark">HM</span><span>CASE / 0248</span><i>ACTIVE</i></div><div className="case-grid"><span>STATUS</span><b>Clarity in progress</b><span>YOUR NEXT STEP</span><b>Start with context</b></div><div className="case-line" /><div className="case-bottom"><span>DISCREET BY DESIGN</span><Arrow /></div></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="coordinates">19° 07' N&nbsp;&nbsp;•&nbsp;&nbsp; 72° 52' E</div>
        </div>
      </section>

      <section className="statement"><div className="shell"><p className="eyebrow">NOT AN AGENCY. NOT A HELPDESK.</p><h2>A steady hand for the things you’d rather not <em>figure out alone.</em></h2><p>We pair specialist expertise with direct, human communication—so you always know what is possible, what it costs, and what comes next.</p></div></section>

      <section id="services" className="services shell"><div className="section-head"><p className="eyebrow"><span /> WHAT WE HANDLE</p><p>Six focused ways to turn a digital headache into a clear plan.</p></div><div className="service-grid">{services.map(([number, title, body]) => <article className="service-card" key={title}><div className="service-number">{number}<Arrow /></div><h3>{title}</h3><p>{body}</p><a href="#assessment" aria-label={`Discuss ${title}`}>Discuss this service <span>→</span></a></article>)}</div></section>

      <section id="approach" className="approach"><div className="shell approach-wrap"><div className="approach-intro"><p className="eyebrow"><span /> HOW IT WORKS</p><h2>Simple, on purpose.</h2><p>Every engagement starts with clarity—not a pitch.</p><a className="button ghost" href="#assessment">Tell us what’s going on <Arrow /></a></div><ol className="steps"><li><span>01</span><div><h3>Free assessment</h3><p>A focused first conversation. We get the lay of the land and assess whether we can help.</p></div></li><li><span>02</span><div><h3>A plan you can hold</h3><p>You get a defined scope, fixed quote, and agreed timeline. No fuzzy deliverables.</p></div></li><li><span>03</span><div><h3>Work, with updates</h3><p>We get to it. You receive useful updates without having to chase for them.</p></div></li><li><span>04</span><div><h3>Clear next steps</h3><p>We hand over the outcome, evidence, or system—and the practical way forward.</p></div></li></ol></div></section>

      <section className="boundary shell"><div><p className="eyebrow">THE HONEST BIT</p><h2>We promise craft and clarity—not outcomes controlled by someone else.</h2></div><p>Platforms, banks, exchanges, and other third parties decide some outcomes. We never overpromise what we cannot control. What we do promise: informed work, transparent expectations, and practical next steps.</p></section>

      <section className="quote shell"><div className="quote-mark">“</div><blockquote>You should not have to become a digital expert just to get unstuck.</blockquote><p>HACK ME NOT <span>— THE DIGITAL FIXER</span></p></section>

      <section id="faq" className="faq shell"><div><p className="eyebrow"><span /> QUESTIONS, ANSWERED</p><h2>Good to know<br />before we begin.</h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${openFaq === index ? "open" : ""}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><b>+</b></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></section>

      <section id="assessment" className="assessment"><div className="shell assessment-wrap"><div className="assessment-copy"><p className="eyebrow"><span /> START HERE</p><h2>Let’s make it<br /><em>make sense.</em></h2><p>Tell us a little about what’s going on. The assessment is free, private, and a useful first step whether or not we work together.</p><div className="reassurance"><span>↳</span><p><b>What happens next?</b><br />We’ll review your note and respond with a sensible next step. No automated runaround.</p></div></div><form onSubmit={submit} aria-label="Free assessment form">{sent ? <div className="form-success"><span>✓</span><h3>Thanks—we’ve got it.</h3><p>This demo form is not connected to a real inbox, but your assessment flow is ready for an integration.</p><button className="text-link" onClick={() => setSent(false)}>Send another note</button></div> : <><label>Your name<input required name="name" placeholder="Jane Smith" /></label><label>Email address<input required type="email" name="email" placeholder="jane@company.com" /></label><label>What do you need help with?<select defaultValue=""><option value="" disabled>Select a service</option>{services.map(([, title]) => <option key={title}>{title}</option>)}<option>Something else</option></select></label><label>Give us the short version<textarea required name="details" placeholder="A little context helps us prepare for the conversation." rows={4} /></label><button className="button primary submit" type="submit">Request a free assessment <Arrow /></button><p className="form-note">Demo form only — submissions are not currently connected.</p></>}</form></div></section>

      <footer><div className="shell footer-top"><a className="logo" href="#top"><span>HM</span> HACK <i>ME NOT</i></a><p>The digital fixer for when digital gets complicated.</p><a className="text-link" href="#top">Back to top <span>↑</span></a></div><div className="shell footer-bottom"><span>© 2026 Hack Me Not</span><span>Built for clarity. Designed for discretion.</span><span>For lawful, ethical and authorised work only.</span></div></footer>
    </main>
  );
}
