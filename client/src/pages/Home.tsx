import { ArrowRight, ArrowUpRight, Check, Workflow, Globe2, TrendingUp, MessageCircle, Search, ShoppingCart, Users } from "lucide-react";
import { Link } from "wouter";
import { ButtonLink, Shell, projects, Rail, ProjectCard } from "@/components/Site";

const steps = [
  ["01", "Tell us what slows you down", "Show us the tasks and handovers that take too much time."],
  ["02", "Find the right improvement", "We identify a practical fix that fits your business."],
  ["03", "Build a better system", "We create the website, workflow or automation you need."],
  ["04", "Keep moving forward", "We help you refine it as your business grows."],
];

const services = [
  { icon: Workflow, number: "01", label: "OPERATIONS SYSTEMS", title: "Make everyday work flow.", copy: "Connect enquiries, follow-ups, admin and customer support so fewer things slip through the cracks.", points: ["Sales and lead follow-up", "Admin and task automation", "Customer support workflows"], href: "/solutions/operations" },
  { icon: Globe2, number: "02", label: "DIGITAL FOUNDATIONS", title: "Give your business a better digital home.", copy: "Professional websites and useful online tools that make it easier for customers to find and work with you.", points: ["Business websites", "Web apps and e-commerce", "Hosting and integrations"], href: "/solutions/digital" },
  { icon: TrendingUp, number: "03", label: "BUSINESS GROWTH", title: "Help the right people find you.", copy: "Build visibility and keep your marketing and customer communication organised.", points: ["Search visibility and SEO", "Content and campaigns", "PR and communication workflows"], href: "/solutions/growth" },
];

const faqs = [
  ["What does Bugdata actually do?", "We help businesses improve the way work gets done through practical websites, connected workflows, automation and digital growth support."],
  ["Do I need to know exactly what I need?", "No. Tell us what is taking too much time or where customers get stuck. We can help identify a sensible first step."],
  ["Can you build a website without automation?", "Absolutely. A clear, effective website can be the right starting point. Integrations and automation can come later if they solve a real need."],
  ["Do you work with small businesses in Zimbabwe?", "Yes. Bugdata is built around practical support for Zimbabwean businesses, including small and growing teams."],
];

export default function Home() {
  return (
    <Shell>
      <div className="clean-home clean-v2">
        <section className="vn-hero-wrap">
          <article className="vn-hero-card">
            <div className="vn-hero-top">
              <span className="vn-eyebrow"><i/> BUSINESS SYSTEMS · BUILT IN ZIMBABWE</span>
              <h1>Less busywork.<br/><em>Better business.</em></h1>
              <p>We build practical websites, connected workflows and automation that give your team more time to do meaningful work.</p>
              <div className="vn-hero-actions">
                <ButtonLink href="/contact" dark>Find your next improvement</ButtonLink>
                <Link className="vn-text-link" href="/work">Explore our work <ArrowUpRight size={16}/></Link>
              </div>
              <span className="vn-hero-note"><Check size={14}/> Practical support for Zimbabwean businesses</span>
            </div>
            <div className="vn-hero-bottom" id="how-it-works">
              <div className="vn-steps-heading"><span>THE BUGDATA APPROACH</span><strong>A clear way forward.</strong></div>
              <div className="vn-steps-grid">
                {steps.map(([number,title,desc]) => <div className="vn-step" key={number}><span className="vn-step-number">{number}</span><strong>{title}</strong><small>{desc}</small></div>)}
              </div>
            </div>
          </article>
          <div className="vn-trust-strip"><span>WEBSITE DESIGN</span><i/><span>BUSINESS AUTOMATION</span><i/><span>CONNECTED WORKFLOWS</span><i/><span>SEO &amp; DIGITAL GROWTH</span></div>
        </section>

        <section className="vn-services-section" id="solutions">
          <div className="vn-container">
            <div className="vn-section-head">
              <div><span className="vn-eyebrow"><i/> HOW WE HELP</span><h2>One business.<br/><em>The right systems.</em></h2></div>
              <p>Start with the part of your business that needs attention. We’ll help you choose a useful next step, not sell you technology you don’t need.</p>
            </div>
            <div className="vn-service-grid">
              {services.map(({icon:Icon,number,label,title,copy,points,href}) => <article className="vn-service-card" key={number}>
                <div className="vn-service-top"><span className="vn-service-icon"><Icon size={22}/></span><span>{number}</span></div>
                <span className="vn-service-label">{label}</span><h3>{title}</h3><p>{copy}</p>
                <ul>{points.map(point=><li key={point}><Check size={14}/>{point}</li>)}</ul>
                <Link className="vn-card-link" href={href}>Explore this service <ArrowRight size={15}/></Link>
              </article>)}
            </div>
            <div className="vn-all-services"><Link className="vn-text-link" href="/solutions/">Explore all solutions <ArrowUpRight size={16}/></Link></div>
          </div>
        </section>

        <section className="vn-why-section">
          <div className="vn-container">
            <div className="vn-section-head vn-why-head">
              <div><span className="vn-eyebrow"><i/> BUILT AROUND YOUR BUSINESS</span><h2>Useful technology.<br/><em>Human thinking.</em></h2></div>
              <p>We start with the way your business actually works. Then we bring in the right mix of people, process and technology.</p>
            </div>
            <div className="vn-why-grid">
              <article><span className="vn-why-icon"><Users size={21}/></span><h3>People stay in control</h3><p>Systems should support your team, not make work harder or remove the human touch.</p></article>
              <article><span className="vn-why-icon"><Search size={21}/></span><h3>Start with the real problem</h3><p>We focus on the bottleneck first, then choose a solution that makes sense.</p></article>
              <article><span className="vn-why-icon"><MessageCircle size={21}/></span><h3>Clear, practical support</h3><p>Understand what is being built, why it matters and how your team can use it.</p></article>
            </div>
          </div>
        </section>

        <section className="vn-work-section">
          <div className="vn-container">
            <div className="vn-section-head vn-work-head">
              <div><span className="vn-eyebrow"><i/> SELECTED WORK &amp; IDEAS</span><h2>Made for real<br/><em>business needs.</em></h2></div>
              <div><p>Websites, products and practical concepts shaped around the people who use them.</p><ButtonLink href="/work">See all our work</ButtonLink></div>
            </div>
            <Rail label="Bugdata client websites, products and concepts">{projects.map(p=><ProjectCard key={p.title} project={p}/>)}</Rail>
          </div>
        </section>

        <section className="vn-faq-section" id="faq">
          <div className="vn-container vn-faq-layout">
            <div><span className="vn-eyebrow"><i/> GOOD TO KNOW</span><h2>Questions,<br/><em>answered.</em></h2><p>Not sure where to begin? Here are a few things businesses often ask us.</p><Link className="vn-text-link" href="/contact">Ask us something else <ArrowUpRight size={15}/></Link></div>
            <div className="vn-faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="vn-cta-section">
          <div className="vn-container"><div className="vn-cta-card"><div><span className="vn-eyebrow"><i/> LET’S MAKE WORK EASIER</span><h2>Ready for work<br/><em>to work better?</em></h2><p>Tell us what you want to improve. We’ll help you find a practical way forward.</p><ButtonLink href="/contact" dark>Talk to Bugdata</ButtonLink></div><div className="vn-cta-orbit" aria-hidden="true"><span>B</span><i/><i/><i/></div></div></div>
        </section>
      </div>
    </Shell>
  );
}
