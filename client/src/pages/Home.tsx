import { ArrowRight, ArrowUpRight, Check, MoveRight } from "lucide-react";
import { Link } from "wouter";
import { ButtonLink, Eyebrow, PillarCard, ProjectCard, Rail, Shell, pillars, projects } from "@/components/Site";

const steps = [
  ["01", "Tell us what slows you down", "Show us the tasks, delays or handovers that make work harder than it needs to be."],
  ["02", "Find the right improvement", "We look at your process first, then choose the right mix of people, tools and technology."],
  ["03", "Build a practical system", "We create the website, workflow or automation around the way your business operates."],
  ["04", "Keep making it better", "Test the result, learn from your team and improve as the business grows."],
];

const faqs = [
  ["What does Bugdata actually do?", "We help businesses improve the way work gets done. That can mean a professional website, connected business workflows, AI-assisted support, search visibility or a combination of practical systems."],
  ["Do I need to know exactly what I need?", "No. Tell us what is taking too much time, where enquiries get missed or what you want customers to do more easily. We can help identify a sensible first step."],
  ["Can you build a website without automation?", "Yes. A clear, effective website can be the right starting point. We can add integrations or automation later if they solve a real business need."],
  ["Do you work with small businesses in Zimbabwe?", "Yes. Bugdata is built around practical support for Zimbabwean businesses, including small and growing teams."],
];

export default function Home() {
  return (
    <Shell>
      <div className="clean-home">
        <section className="clean-hero container">
          <div className="clean-hero-card">
            <div className="clean-hero-copy">
              <span className="clean-kicker"><i/> BUSINESS SYSTEMS · BUILT IN ZIMBABWE</span>
              <h1>Find the work<br/><em>costing you time.</em></h1>
              <p>We help businesses work smarter with useful websites, connected workflows and automation that takes repetitive work off your team's plate.</p>
              <div className="clean-actions">
                <ButtonLink href="/contact" dark>Find your next improvement</ButtonLink>
                <Link className="clean-secondary-link" href="/work">See what we’ve built <ArrowUpRight size={16}/></Link>
              </div>
              <div className="clean-trustline"><span><Check size={14}/> Practical, people-first systems</span><span><Check size={14}/> Made for Zimbabwean businesses</span></div>
            </div>
            <div className="clean-hero-image">
              <img src="/assets/images/bugdata-local-business-hero.webp" alt="Zimbabwean small-business owners working together at a laptop" fetchPriority="high"/>
              <div className="clean-image-note"><span>THE BUGDATA APPROACH</span><strong>Less admin.<br/>Clearer workflows.</strong></div>
            </div>
            <span className="clean-card-index">01 / A BETTER WAY TO WORK</span>
          </div>
          <div className="clean-hero-foot"><span>WEBSITE DESIGN</span><i/><span>BUSINESS AUTOMATION</span><i/><span>CONNECTED WORKFLOWS</span><i/><span>DIGITAL GROWTH</span></div>
        </section>

        <section className="clean-steps-section" id="how-it-works">
          <div className="container">
            <div className="clean-section-heading">
              <span className="clean-kicker"><i/> A SIMPLE PLACE TO START</span>
              <h2>Good work deserves<br/><em>better systems.</em></h2>
              <p>No complicated jargon. Just a clear process for finding what can work better and building a useful solution.</p>
            </div>
            <div className="clean-steps-grid">
              {steps.map(([number,title,desc]) => <article className="clean-step-card" key={number}><span className="clean-step-number">{number}</span><div className="clean-step-icon"><MoveRight size={20}/></div><h3>{title}</h3><p>{desc}</p></article>)}
            </div>
          </div>
        </section>

        <section className="clean-services-section">
          <div className="container">
            <div className="clean-section-heading clean-heading-row">
              <div><span className="clean-kicker"><i/> HOW WE HELP</span><h2>One business.<br/><em>The right tools.</em></h2></div>
              <p>Start with the part of your business that needs attention. We’ll help you choose a practical next step, not sell you technology you don’t need.</p>
            </div>
            <div className="clean-service-grid">{pillars.map(p => <PillarCard key={p.n} item={p}/>)}</div>
            <div className="clean-more-link"><Link className="text-link" href="/solutions/">Explore all solutions <ArrowRight size={16}/></Link></div>
          </div>
        </section>

        <section className="clean-work-section">
          <div className="container">
            <div className="clean-section-heading clean-heading-row">
              <div><span className="clean-kicker"><i/> SELECTED WORK &amp; IDEAS</span><h2>Built for real<br/><em>business needs.</em></h2></div>
              <div className="clean-work-intro"><p>Websites, products and practical concepts shaped around the people who use them.</p><ButtonLink href="/work">Explore our work</ButtonLink></div>
            </div>
            <Rail label="Bugdata client websites, products and concepts">{projects.map(p => <ProjectCard key={p.title} project={p}/>)}</Rail>
          </div>
        </section>

        <section className="clean-faq-section" id="faq">
          <div className="container clean-faq-layout">
            <div className="clean-section-heading"><span className="clean-kicker"><i/> GOOD TO KNOW</span><h2>Questions,<br/><em>answered.</em></h2><p>Not sure where to begin? Here are a few things businesses often ask us.</p><Link className="text-link" href="/contact">Ask us something else <ArrowUpRight size={15}/></Link></div>
            <div className="clean-faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="clean-cta-section">
          <div className="container clean-cta-card">
            <div><span className="clean-kicker"><i/> LET’S MAKE WORK EASIER</span><h2>What could your<br/><em>business do next?</em></h2><p>Tell us what you’re trying to improve. We’ll help you find a practical way forward.</p><ButtonLink href="/contact" dark>Start a conversation</ButtonLink></div>
            <div className="clean-cta-mark" aria-hidden="true"><span>B</span><i/><i/><i/></div>
          </div>
        </section>
      </div>
    </Shell>
  );
}
