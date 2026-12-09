import { ArrowRight, ArrowUpRight, MoveRight } from "lucide-react";
import { Link } from "wouter";
import { ButtonLink, Eyebrow, Mark, PillarCard, ProjectCard, Rail, Shell, pillars, projects } from "@/components/Site";

export default function Home() {
  return (
    <Shell>
      <section className="hero">
        <div className="hero-copy">
          <Eyebrow>BUSINESS SYSTEMS · ZIMBABWE</Eyebrow>
          <h1>Make your business<br/><em>work smarter.</em></h1>
          <p className="hero-lead">Bugdata helps growing businesses simplify operations, automate repetitive work and build the digital systems they need to move forward.</p>
          <div className="hero-actions">
            <ButtonLink href="/contact" dark>Let's improve your operations</ButtonLink>
            <ButtonLink href="/work">Explore our work</ButtonLink>
          </div>
          <div className="hero-pills"><span><i/> Operations</span><span><i/> Digital foundations</span><span><i/> Business growth</span></div>
        </div>
        <div className="hero-image-wrap">
          <img src={`${import.meta.env.BASE_URL}assets/images/bugdata-local-business-hero.webp`} alt="Zimbabwean small-business owners working together at a laptop" fetchPriority="high"/>
          <div className="image-note"><span>BETTER SYSTEMS START WITH</span><b>Understanding the work.</b><ArrowRight/></div>
          <div className="hero-image-index">01 <span>/ 03</span></div>
        </div>
        <div className="hero-side-label">PRACTICAL TECHNOLOGY. HUMAN PARTNERSHIP.</div>
      </section>
      <section className="intro-section">
        <div className="container intro-grid"><div><Eyebrow>A BETTER WAY TO WORK</Eyebrow><h2>Technology should make running a business <em>easier.</em></h2></div><div className="intro-text"><p>Not more complicated. We begin with how your business works today, then shape clear processes and useful technology around the real problem.</p><Link className="text-link" href="/about">The way we work <ArrowUpRight size={15}/></Link></div></div>
        <div className="container value-row">{[["01","Understand the problem","Start with the work that repeats, waits or gets handed off."],["02","Build the right system","Choose people, process and technology to suit the situation."],["03","Improve how work gets done","Test the approach and keep improving with your team."]].map(x=><div className="value-card" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div>
      </section>
      <section className="services-section"><div className="container section-head"><div><Eyebrow>THREE WAYS WE HELP</Eyebrow><h2>Better systems.<br/><em>More room to grow.</em></h2></div><p>Some businesses need a website. Others need to make daily work easier. We help you start with the need that matters most.</p></div><Rail label="service pillars">{pillars.map(p=><PillarCard key={p.n} item={p}/>)}</Rail><div className="container service-all"><Link className="text-link" href="/solutions/">Explore all solutions <ArrowRight size={16}/></Link></div></section>
      <section className="work-section"><div className="container section-head"><div><Eyebrow>SELECTED WORK &amp; IDEAS</Eyebrow><h2>Client websites.<br/><em>Products &amp; ideas.</em></h2></div><div className="head-action"><p>Tamed Marketers, Mazie Engineering and FirstMeals link to their live client sites. Car Finder is a public product; concept-stage work is labelled separately.</p><ButtonLink href="/work">Explore the work</ButtonLink></div></div><div className="container"><Rail label="client websites, products and concepts">{projects.map(p=><ProjectCard key={p.title} project={p}/>)}</Rail></div></section>
      <section className="process-section"><div className="container process-grid"><div><Eyebrow>A PRACTICAL PARTNER</Eyebrow><h2>Understand.<br/><em>Design. Build. Improve.</em></h2><p>Good systems fit the way your business actually runs. We make the work visible before choosing a tool.</p><ButtonLink href="/about">How we work</ButtonLink></div><div className="process-steps">{[["01","Understand","Map the work as it happens today."],["02","Design","Find a practical way to reduce friction."],["03","Build","Implement the agreed solution."],["04","Improve","Test, learn and support what comes next."]].map(x=><div className="process-step" key={x[0]}><span>{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div><MoveRight size={18}/></div>)}</div></div></section>
      <section className="cta-section"><div className="container cta-card"><span className="eyebrow">LET'S MAKE THE WORK EASIER</span><h2>Where is work<br/><em>getting stuck?</em></h2><p>Tell us one task that keeps eating your week. We’ll discuss a practical next step and clarify the scope before work begins.</p><ButtonLink href="/contact" dark>Start a project</ButtonLink><span className="cta-mark"><Mark/></span></div></section>
    </Shell>
  );
}
