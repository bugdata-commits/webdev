import { ArrowRight, ArrowUpRight, Check, Workflow, Globe2, TrendingUp, MessageCircle, Search, Users, Clock3, Repeat2 } from "lucide-react";
import { Link } from "wouter";
import { ButtonLink, Shell, projects, Rail, ProjectCard } from "@/components/Site";

const steps = [
  ["01", "Diagnose", "Find the point where time, enquiries or work are being lost."],
  ["02", "Design", "Agree on the simplest useful fix, scope and price."],
  ["03", "Build", "Put the website or workflow into practice and test it."],
  ["04", "Improve", "Refine the system as your business and needs change."],
];
const services = [
  { icon: Globe2, number: "01", label: "DIGITAL FOUNDATIONS", title: "Websites that turn visits into enquiries.", copy: "Give customers a clear place to understand what you do, trust your business and take the next step.", points: ["Business websites", "Web applications and online shops", "Clear enquiry and booking journeys"], href: "/solutions/digital" },
  { icon: Workflow, number: "02", label: "OPERATIONS SYSTEMS", title: "Automation that follows up for you.", copy: "Connect enquiries, reminders and repetitive admin so fewer important tasks depend on memory.", points: ["Lead capture and follow-up", "Admin and task automation", "Customer support workflows"], href: "/solutions/operations" },
  { icon: TrendingUp, number: "03", label: "SEARCH & CONTENT", title: "Help the right people find you.", copy: "Make your business easier to discover and give customers useful reasons to choose you.", points: ["Search visibility and SEO", "Useful website content", "Marketing and communication systems"], href: "/solutions/growth" },
];
const faqs = [
  ["What does Bugdata actually do?", "We build websites and connected systems that help businesses capture enquiries, follow up and reduce repetitive admin."],
  ["Do I need to know what needs fixing?", "No. Start by describing what keeps getting delayed, repeated or forgotten. We will help identify a practical first step."],
  ["Will I know the price before work begins?", "Yes. We agree the plan, scope and price with you before building begins."],
  ["Can we start with just one problem?", "That is often the best way to begin. Fix one bottleneck, learn from it, then decide what should come next."],
];
export default function Home() {
  return <Shell><div className="clean-home clean-v2 blueprint-home">
    <section className="vn-hero-wrap">
      <article className="vn-hero-card blueprint-hero">
        <div className="vn-hero-top">
          <span className="vn-eyebrow"><i/> BUSINESS SYSTEMS · BUILT IN ZIMBABWE</span>
          <h1>Your business should not depend on you <em>remembering everything.</em></h1>
          <p>We build websites and automated systems that capture enquiries, follow up and cut repetitive admin, so you can get back to running the business.</p>
          <div className="vn-hero-actions">
            <ButtonLink href="/contact" dark>Book a business diagnosis</ButtonLink>
            <Link className="vn-text-link" href="/work">See what we’ve built <ArrowUpRight size={16}/></Link>
          </div>
          <span className="vn-hero-note"><Check size={14}/> Clear plan and price before we build</span>
        </div>
        <div className="blueprint-visual" aria-label="A simple enquiry-to-sale workflow">
          <div className="blueprint-visual-head"><span>FROM FIRST MESSAGE TO FOLLOW-UP</span><span>ONE CONNECTED FLOW</span></div>
          <div className="blueprint-flow"><div><MessageCircle/><b>Enquiry</b><small>Customer reaches out</small></div><i/><div><Workflow/><b>System</b><small>Details are organised</small></div><i/><div><Check/><b>Follow-up</b><small>Next step is prompted</small></div></div>
        </div>
        <div className="vn-hero-bottom" id="how-it-works">
          <div className="vn-steps-heading"><span>THE BUGDATA APPROACH</span><strong>A clear way forward.</strong></div>
          <div className="vn-steps-grid">{steps.map(([number,title,desc])=><div className="vn-step" key={number}><span className="vn-step-number">{number}</span><strong>{title}</strong><small>{desc}</small></div>)}</div>
        </div>
      </article>
      <div className="vn-trust-strip"><span>WEBSITE DESIGN</span><i/><span>BUSINESS AUTOMATION</span><i/><span>CONNECTED WORKFLOWS</span><i/><span>SEO &amp; DIGITAL GROWTH</span></div>
    </section>

    <section className="vn-problem-section"><div className="vn-container">
      <div className="vn-section-head"><div><span className="vn-eyebrow"><i/> WHERE IS IT LEAKING?</span><h2>Small gaps create<br/><em>expensive friction.</em></h2></div><p>It is rarely one dramatic problem. It is the small things that keep slipping through the day.</p></div>
      <div className="vn-problem-grid">
        <article><span><MessageCircle/></span><small>01 / ENQUIRIES</small><h3>Good enquiries go cold.</h3><p>Messages arrive after hours, get buried or never receive a useful follow-up.</p></article>
        <article><span><Repeat2/></span><small>02 / ADMIN</small><h3>Admin eats the day.</h3><p>The same details are typed, copied, checked and chased again and again.</p></article>
        <article><span><Search/></span><small>03 / DISCOVERY</small><h3>Customers cannot choose you.</h3><p>People struggle to find your business or understand why they should trust it.</p></article>
      </div>
    </div></section>

    <section className="vn-services-section" id="solutions"><div className="vn-container">
      <div className="vn-section-head"><div><span className="vn-eyebrow"><i/> WHAT WE BUILD</span><h2>Practical systems.<br/><em>Less chasing.</em></h2></div><p>Start with the part of the business that needs attention. We choose tools around the problem, not the other way round.</p></div>
      <div className="vn-service-grid">{services.map(({icon:Icon,number,label,title,copy,points,href})=><article className="vn-service-card" key={number}><div className="vn-service-top"><span className="vn-service-icon"><Icon size={22}/></span><span>{number}</span></div><span className="vn-service-label">{label}</span><h3>{title}</h3><p>{copy}</p><ul>{points.map(point=><li key={point}><Check size={14}/>{point}</li>)}</ul><Link className="vn-card-link" href={href}>Explore this service <ArrowRight size={15}/></Link></article>)}</div>
    </div></section>

    <section className="vn-why-section"><div className="vn-container">
      <div className="vn-section-head vn-why-head"><div><span className="vn-eyebrow"><i/> WHAT CHANGES</span><h2>More room for<br/><em>work that matters.</em></h2></div><p>The goal is not more software. It is fewer avoidable steps and a business that is easier to run.</p></div>
      <div className="vn-why-grid"><article><span className="vn-why-icon"><Clock3/></span><h3>Less retyping</h3><p>Capture useful information once and make it available where the work happens.</p></article><article><span className="vn-why-icon"><Repeat2/></span><h3>Fewer repeated questions</h3><p>Give customers clear information and guide common requests to the right next step.</p></article><article><span className="vn-why-icon"><Check/></span><h3>More reliable follow-up</h3><p>Use reminders and connected workflows to help important tasks keep moving.</p></article></div>
    </div></section>

    <section className="vn-work-section"><div className="vn-container">
      <div className="vn-section-head vn-work-head"><div><span className="vn-eyebrow"><i/> OUR WORK</span><h2>Built for real<br/><em>business needs.</em></h2></div><div><p>Client websites and products, explained plainly. We separate live work from ideas still being explored.</p><ButtonLink href="/work">Explore our work</ButtonLink></div></div>
      <Rail label="Bugdata client websites, products and concepts">{projects.map(p=><ProjectCard key={p.title} project={p}/>)}</Rail>
    </div></section>

    <section className="vn-faq-section" id="faq"><div className="vn-container vn-faq-layout">
      <div><span className="vn-eyebrow"><i/> GOOD TO KNOW</span><h2>Clear answers.<br/><em>Before we start.</em></h2><p>Not sure where to begin? Start with the problem you want to solve.</p><Link className="vn-text-link" href="/contact">Ask us a question <ArrowUpRight size={15}/></Link></div>
      <div className="vn-faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
    </div></section>
    <section className="vn-cta-section"><div className="vn-container"><div className="vn-cta-card"><div><span className="vn-eyebrow"><i/> START WITH ONE BOTTLENECK</span><h2>Fix one thing.<br/><em>Then the next.</em></h2><p>Tell us where work gets stuck. We will help you map a practical first improvement.</p><ButtonLink href="/contact" dark>Book a business diagnosis</ButtonLink></div><div className="vn-cta-orbit" aria-hidden="true"><span>B</span><i/><i/><i/></div></div></div></section>
  </div></Shell>;
}