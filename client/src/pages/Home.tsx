import { ArrowRight, ArrowUpRight, MoveRight } from "lucide-react";
import { Link } from "wouter";
import { ButtonLink, Eyebrow, Mark, PillarCard, ProjectCard, Rail, Shell, pillars, projects } from "@/components/Site";

export default function Home() {
  return (
    <Shell>
      <section className="event-ribbon" aria-label="Upcoming BugData event"><div className="event-ribbon-inner"><div><span className="event-ribbon-kicker">NEW YEAR · BULAWAYO</span><strong>Build. Launch. Automate.</strong><span>1 January 2027 · Practical digital business masterclass</span></div><Link href="/events/build-launch-automate-2027" className="event-ribbon-link">Explore the event <ArrowUpRight size={15}/></Link></div></section>
      <section className="hero hero-brand">
        <div className="hero-copy">
          <Eyebrow>BUSINESS SYSTEMS · BUILT IN ZIMBABWE</Eyebrow>
          <h1>Make your business<br/><em>run better.</em></h1>
          <p className="hero-lead">We design practical websites, connect everyday workflows and automate repetitive work — so your team spends less time chasing tasks and more time serving customers.</p>
          <div className="hero-actions">
            <ButtonLink href="/contact" dark>Find your next improvement</ButtonLink>
            <ButtonLink href="/work">See what we’ve built</ButtonLink>
          </div>
          <div className="hero-pills"><span><i/> Operations automation</span><span><i/> Websites &amp; digital tools</span><span><i/> Growth systems</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img src={`${import.meta.env.BASE_URL}assets/images/bugdata-local-business-hero.webp`} alt="Zimbabwean small-business owners working together at a laptop" fetchPriority="high"/>
            <div className="hero-image-overlay"><span>BUILT AROUND REAL WORK</span><strong>People-first systems.<br/>Practical by design.</strong></div>
          </div>
          <div className="hero-floating-card">
            <span className="hero-card-label"><Mark/> THE BUGDATA APPROACH</span>
            <strong>Less admin. Clearer workflows.</strong>
            <div className="hero-card-tags"><span>Sales</span><span>Operations</span><span>Customer care</span></div>
          </div>
        </div>
      </section>
      <section className="intro-section intro-scroll-section">
        <div className="container intro-grid"><img className="intro-heading-art" src={`${import.meta.env.BASE_URL}images/time-money-hourglass.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async"/><div className="intro-heading"><Eyebrow>A BETTER WAY TO WORK</Eyebrow><h2>Save time and money.<br/><em>Make work easier.</em></h2></div><div className="intro-text"><p>We build automated sales, admin and public-relations (PR) systems to capture enquiries, prompt follow-ups and reduce repetitive work. A chatbot can be one tool inside a wider system, designed to help your team save time and money.</p><Link className="text-link" href="/about">The way we work <ArrowUpRight size={15}/></Link></div></div>
        <div className="container intro-marquee" role="group" aria-label="Business systems and outcomes">
          <span className="sr-only">Save time and money. Automated sales systems. Admin workflows. Public relations systems. Lead follow-up.</span>
          <div className="intro-marquee-window" aria-hidden="true"><div className="intro-marquee-track">
            <div className="intro-marquee-group"><span>Save time and money</span><i/><span>Automated sales systems</span><i/><span>Admin workflows</span><i/><span>Public relations systems</span><i/><span>Lead follow-up</span><i/></div>
            <div className="intro-marquee-group" aria-hidden="true"><span>Save time and money</span><i/><span>Automated sales systems</span><i/><span>Admin workflows</span><i/><span>Public relations systems</span><i/><span>Lead follow-up</span><i/></div>
          </div></div>
        </div>
        <div className="container value-row">{[["01","Understand the problem","Start with the work that repeats, waits or gets handed off."],["02","Build the right system","Choose people, process and technology to suit the situation."],["03","Improve how work gets done","Test the approach and keep improving with your team."]].map(x=><div className="value-card" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div>
      </section>
      <section className="services-section"><div className="container section-head"><div><Eyebrow>THREE WAYS WE HELP</Eyebrow><h2>Better systems.<br/><em>More room to grow.</em></h2></div><p>Some businesses need a website. Others need to make daily work easier. We help you start with the need that matters most.</p></div><div className="container pillar-grid">{pillars.map(p=><PillarCard key={p.n} item={p}/>)}</div><div className="container service-all"><Link className="text-link" href="/solutions/">Explore all solutions <ArrowRight size={16}/></Link></div></section>
      <section className="work-section"><div className="container section-head"><div><Eyebrow>SELECTED WORK &amp; IDEAS</Eyebrow><h2>Client websites.<br/><em>Products &amp; ideas.</em></h2></div><div className="head-action"><p>Tamed Marketers, Mazie Engineering and FirstMeals link to their live client sites. Car Finder is a public product; concept-stage work is labelled separately.</p><ButtonLink href="/work">Explore the work</ButtonLink></div></div><div className="container"><Rail label="client websites, products and concepts">{projects.map(p=><ProjectCard key={p.title} project={p}/>)}</Rail></div></section>
      <section className="resource-preview"><div className="container resource-preview-inner"><div><Eyebrow>THE BUGDATA TOOLKIT</Eyebrow><h2>Good ideas need<br/><em>the right tools.</em></h2><p>Explore practical guides and digital tools for building, launching and growing a business.</p></div><ButtonLink href="/resources">Explore resources</ButtonLink></div></section><section className="process-section"><div className="container process-grid"><div><Eyebrow>A PRACTICAL PARTNER</Eyebrow><h2>Understand.<br/><em>Design. Build. Improve.</em></h2><p>Good systems fit the way your business actually runs. We make the work visible before choosing a tool.</p><ButtonLink href="/about">How we work</ButtonLink></div><div className="process-steps">{[["01","Understand","Map the work as it happens today."],["02","Design","Find a practical way to reduce friction."],["03","Build","Implement the agreed solution."],["04","Improve","Test, learn and support what comes next."]].map(x=><div className="process-step" key={x[0]}><span>{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div><MoveRight size={18}/></div>)}</div></div></section>
      <section className="cta-section"><div className="container cta-card"><span className="eyebrow">LET'S MAKE THE WORK EASIER</span><h2>Where is work<br/><em>getting stuck?</em></h2><p>Tell us what you are building, what is slowing you down and what a better result would look like. We will take it from there.</p><ButtonLink href="/contact" dark>Tell us what you need</ButtonLink><span className="cta-mark"><Mark/></span></div></section>
    </Shell>
  );
}
