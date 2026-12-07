import { Link, useLocation } from "wouter";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { usePageMeta } from "@/lib/metadata";

export function Mark() {
  return <span className="brand-mark" aria-hidden="true"><i/><i/><i/><i/></span>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const close = () => setOpen(false);
  useEffect(() => close(), [location]);

  return (
    <header className="header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="Bugdata Investments home"><img className="brand-logo" src="/images/bugdata-logo.png" width={58} height={63} alt="" /><span className="brand-name"><strong>Bugdata</strong><small>INVESTMENTS</small></span></Link>
        <button className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
          <Link onClick={close} href="/">Home</Link>
          <div className="nav-group"><Link onClick={close} href="/solutions">Solutions <ChevronDown size={13}/></Link><div className="dropdown">{[["/solutions/operations","Operations systems"],["/solutions/digital","Digital foundations"],["/solutions/growth","Business growth"]].map(item=><Link key={item[0]} href={item[0]} onClick={close}><b>{item[1]}</b><small>Practical help for growing businesses.</small></Link>)}</div></div>
          <Link onClick={close} href="/work">Our work</Link>
          <Link onClick={close} href="/about">About</Link>
          <Link onClick={close} href="/pricing">Pricing</Link>
          <Link onClick={close} href="/resources">Resources</Link>
          <Link className="nav-mobile-extra" onClick={close} href="/support">Support</Link>
          <Link className="button button-dark nav-cta" href="/contact" onClick={close}>Start a project <ArrowUpRight size={15}/></Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer"><div className="container">
      <div className="footer-main">
        <div><Link href="/" className="brand brand-footer" aria-label="Bugdata Investments home"><img className="brand-logo" src="/images/bugdata-logo.png" width={58} height={63} alt="" /><span className="brand-name"><strong>Bugdata</strong><small>INVESTMENTS</small></span></Link><p>Practical systems for Zimbabwean businesses.<br/>Technology that helps good work move forward.</p><a className="footer-phone" href="tel:+263717051860">+263 71 705 1860</a><br/><a className="footer-phone" href="tel:+263782067259">+263 78 206 7259</a></div>
        <div><h4>Explore</h4><Link href="/solutions">Solutions</Link><Link href="/work">Our work</Link><Link href="/about">About Bugdata</Link><Link href="/pricing">Pricing</Link><Link href="/resources">Resources &amp; learning</Link></div>
        <div><h4>Services</h4><Link href="/solutions/operations">Operations systems</Link><Link href="/solutions/digital">Digital foundations</Link><Link href="/solutions/growth">Business growth</Link><Link href="/products">Business products</Link><Link href="/support">Support</Link></div>
        <div className="footer-action"><span className="eyebrow">ONE PROCESS AT A TIME</span><h3>Where is work getting stuck?</h3><Link className="footer-link" href="/contact">Start a project <ArrowUpRight size={15}/></Link><a className="footer-link" href="tel:+263717051860">Call Bugdata <ArrowUpRight size={15}/></a><a className="footer-link" href="https://wa.me/263717051860" target="_blank" rel="noreferrer">WhatsApp Bugdata <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Bugdata Investments</span><span>Built around better ways of working.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
    </div></footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  usePageMeta(location);
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) { return <span className="eyebrow"><i/> {children}</span>; }
export function ButtonLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  const className = `button ${dark ? "button-dark" : "button-light"}`;
  const content = <>{children}<ArrowUpRight size={16}/></>;
  return href.endsWith(".html") ? <a className={className} href={href}>{content}</a> : <Link className={className} href={href}>{content}</Link>;
}

export const pillars = [
  { n: "01", eyebrow: "OPERATIONS SYSTEMS", title: "Make everyday work flow better.", desc: "Improve how your business handles customers, information and the work in between.", href: "/solutions/operations", image: "ops", list: ["Workflow mapping", "Automation & AI assistants", "Customer enquiry management", "Lead and appointment follow-up"] },
  { n: "02", eyebrow: "DIGITAL FOUNDATIONS", title: "Build a digital home for your business.", desc: "Create clear, useful websites and tools customers can rely on.", href: "/solutions/digital", image: "digital", list: ["Business websites", "Web applications", "Bookings & e-commerce", "Hosting, care & integration"] },
  { n: "03", eyebrow: "BUSINESS GROWTH", title: "Help the right customers find you.", desc: "Strengthen your visibility with practical digital experiences and communication.", href: "/solutions/growth", image: "growth", list: ["Content & social support", "Search visibility", "Email marketing", "Promotional design"] },
];

export const projects = [
  { title: "Completed project", status: "COMPLETED PROJECT PLACEHOLDER", cat: "Website", desc: "Replace with a verified Bugdata project, authorised client name and actual screenshot before publication.", tone: "project-one" },
  { title: "In-development project", status: "IN DEVELOPMENT PLACEHOLDER", cat: "Business system", desc: "Replace with an approved current project and a truthful summary of what is being built.", tone: "project-two" },
  { title: "Concept demonstration", status: "CONCEPT PLACEHOLDER", cat: "Digital experience", desc: "Clearly label experimental demonstrations; never present a concept as completed client work.", tone: "project-three" },
];

export function Rail({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return <div className="rail-wrap"><div className="rail-controls"><button aria-label={`Scroll ${label} left`} onClick={() => ref.current?.scrollBy({ left: -360, behavior: "smooth" })}><ChevronLeft/></button><button aria-label={`Scroll ${label} right`} onClick={() => ref.current?.scrollBy({ left: 360, behavior: "smooth" })}><ChevronRight/></button></div><div className="rail" aria-label={label} ref={ref}>{children}</div></div>;
}

export function ProjectCard({ project }: { project: typeof projects[number] }) {
  return <article className="project-card"><div className={`project-art ${project.tone}`}><div className="project-window"><span/><span/><span/><div className="window-lines"><i/><i/><i/><i/></div><div className="window-block"/></div><span className="status-tag">{project.status}</span></div><div className="project-copy"><span className="eyebrow">{project.cat}</span><h3>{project.title}</h3><p>{project.desc}</p><Link className="text-link" href="/work">Explore Bugdata work <ArrowUpRight size={15}/></Link></div></article>;
}

export function PillarCard({ item }: { item: typeof pillars[number] }) {
  return <article className="pillar-card"><div className={`pillar-visual ${item.image}`}><span className="pillar-index">{item.n}</span><div className="visual-orbit"><i/><i/><i/><i/></div><span className="visual-caption">{item.eyebrow}</span></div><div className="pillar-copy"><Eyebrow>{item.eyebrow}</Eyebrow><h3>{item.title}</h3><p>{item.desc}</p><ul>{item.list.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul><Link className="text-link" href={item.href}>Explore this service <ArrowUpRight size={15}/></Link></div></article>;
}
