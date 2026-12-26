import { Link, useLocation } from "wouter";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Menu, ShoppingCart, UserRound, X } from "lucide-react";
import { usePageMeta } from "@/lib/metadata";

export function Mark() {
  return <span className="brand-mark" aria-hidden="true"><i/><i/><i/><i/></span>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [location] = useLocation();
  const currentPath = location === "/" ? "/" : location.replace(/\/+$/, "");
  const close = () => { setOpen(false); setSolutionsOpen(false); };
  useEffect(() => close(), [location]);
  useEffect(() => {
    const refreshCart = () => {
      try {
        const items = JSON.parse(window.localStorage.getItem("bugdata-shop-cart-v1") || "[]");
        setCartCount(Array.isArray(items) ? items.reduce((total, item) => total + (Number.isInteger(item?.quantity) && item.quantity > 0 ? item.quantity : 0), 0) : 0);
      } catch { setCartCount(0); }
    };
    refreshCart();
    window.addEventListener("storage", refreshCart);
    window.addEventListener("pageshow", refreshCart);
    window.addEventListener("focus", refreshCart);
    return () => {
      window.removeEventListener("storage", refreshCart);
      window.removeEventListener("pageshow", refreshCart);
      window.removeEventListener("focus", refreshCart);
    };
  }, []);

  return (
    <header className={currentPath === "/" ? "header clean-header" : "header"}>
      <div className="nav-wrap">
        <Link href="/" className="brand brand-logo-only clean-brand" aria-label="Bugdata Investments home"><img className="brand-logo" src="/images/bugdata-logo.png" width={54} height={58} alt="Bugdata Investments logo" /><span className="clean-brand-copy"><strong>bugdata</strong><small>INVESTMENTS</small></span></Link>
        <button ref={menuButtonRef} type="button" className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        <nav id="site-navigation" className={open ? "nav open" : "nav"} aria-label="Main navigation" onKeyDown={(event) => { if (event.key === "Escape" && open) { event.preventDefault(); close(); if (menuButtonRef.current?.getClientRects().length) menuButtonRef.current.focus(); } }}>
          <Link onClick={close} href="/">Home</Link>
          <Link onClick={close} href="/products">Build &amp; Shop</Link>
          <Link onClick={close} href="/support">Client Portal</Link>
          <Link onClick={close} href="/vip-tools">VIP Tools</Link>
          <Link onClick={close} href="/events/build-launch-automate-2027">Events &amp; Boardroom</Link>
          <Link onClick={close} href="/work">Our Work</Link>
          <Link onClick={close} href="/blog">Blog</Link>
          <div className={`nav-group${solutionsOpen ? " submenu-open" : ""}`}>
            <Link onClick={close} href="/solutions/" aria-current={currentPath === "/solutions" ? "page" : undefined}>Solutions <ChevronDown size={13}/></Link>
            <button type="button" className="submenu-toggle" aria-label={solutionsOpen ? "Close solutions submenu" : "Open solutions submenu"} aria-expanded={solutionsOpen} aria-controls="solutions-menu" onClick={() => setSolutionsOpen((value) => !value)}><ChevronDown size={16}/></button>
            <div id="solutions-menu" className="dropdown">
              <Link href="/solutions/" onClick={close}><b>All solutions</b><small>See the full range of practical support.</small></Link>
              {[["/solutions/operations","Operations systems"],["/solutions/digital","Digital foundations"],["/solutions/growth","Business growth"]].map(item => <Link key={item[0]} href={item[0]} onClick={close}><b>{item[1]}</b><small>Practical help for growing businesses.</small></Link>)}
            </div>
          </div>
          <Link onClick={close} href="/pricing">Pricing</Link>
          <Link onClick={close} href="/about">About</Link>
          <a className="nav-mobile-extra" href="/account.html" onClick={close}>Sign up / log in</a>
          <a className="nav-mobile-extra" href="/shop.html#shop-cart" onClick={close}>View cart{cartCount ? ` (${cartCount})` : ""}</a>
          <a className="button button-dark nav-cta" href="/contact" onClick={close}>Book a diagnosis <ArrowUpRight size={15}/></a>
        </nav>
        {currentPath !== "/" && <div className="header-actions" aria-label="Account and cart">
          <a className="header-action" href="/account.html" aria-label="Sign up or log in" title="Sign up or log in"><UserRound size={18}/><span>Account</span></a>
          <a className="header-action header-cart" href="/shop.html#shop-cart" aria-label={`View cart${cartCount ? `, ${cartCount} ${cartCount === 1 ? "item" : "items"}` : ""}`} title="View cart"><ShoppingCart size={18}/><span>Cart</span>{cartCount > 0 && <span className="header-cart-count" aria-hidden="true">{cartCount}</span>}</a>
        </div>}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer"><div className="container">
      <div className="footer-main">
        <div><Link href="/" className="brand brand-footer brand-logo-only" aria-label="Bugdata Investments home"><img className="brand-logo" src="/images/bugdata-logo.png" width={88} height={96} alt="Bugdata Investments logo" /></Link><p>Practical systems for Zimbabwean businesses.<br/>Technology that helps good work move forward.</p><a className="footer-phone" href="tel:+263717051860">+263 71 705 1860</a><br/><a className="footer-phone" href="tel:+263782067259">+263 78 206 7259</a></div>
        <div><h4>Explore</h4><Link href="/solutions/">Solutions</Link><Link href="/work">Work</Link><Link href="/about">About Bugdata</Link><Link href="/pricing">Pricing</Link><Link href="/resources">Entrepreneurial resources</Link></div>
        <div><h4>Services</h4><Link href="/solutions/operations">Operations systems</Link><Link href="/solutions/digital">Digital foundations</Link><Link href="/solutions/growth">Business growth</Link><Link href="/products">Business products &amp; shop</Link><Link href="/resources">Tools, guides &amp; learning</Link><Link href="/support/">Support &amp; client portal</Link></div>
        <div className="footer-action"><span className="eyebrow">ONE PROCESS AT A TIME</span><h3>Where is work getting stuck?</h3><Link className="footer-link" href="/contact">Start a project <ArrowUpRight size={15}/></Link><a className="footer-link" href="tel:+263717051860">Call Bugdata <ArrowUpRight size={15}/></a><a className="footer-link" href="https://wa.me/263717051860" target="_blank" rel="noreferrer">WhatsApp Bugdata <ArrowUpRight size={15}/></a></div>
      </div>
      <div className="footer-bottom"><span>© Bugdata Investments</span><span>Built around better ways of working.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
    </div></footer>
  );
}

function BrandLoader() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("bugdata-brand-intro-seen") === "1";
    } catch { /* Storage may be unavailable; show the short intro anyway. */ }
    if (alreadySeen) return;
    setVisible(true);
    try { window.sessionStorage.setItem("bugdata-brand-intro-seen", "1"); } catch { /* Ignore storage restrictions. */ }
    const timer = window.setTimeout(() => setVisible(false), 1180);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return <div className="brand-loader" role="status" aria-label="Loading Bugdata Investments">
    <div className="brand-loader-mark">
      <svg className="brand-loader-trace" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M60 5 109 33.5 109 86.5 60 115 11 86.5 11 33.5Z"/>
      </svg>
      <span className="brand-loader-orbit" aria-hidden="true"/>
      <img src="/images/bugdata-logo.png" alt="" />
    </div>
    <span className="brand-loader-word">BUGDATA <i>INVESTMENTS</i></span>
    <span className="brand-loader-caption">Making business work better</span>
  </div>;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  usePageMeta(location);
  return <><BrandLoader/><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><a className="whatsapp-float" href="https://wa.me/263717051860" target="_blank" rel="noreferrer" aria-label="Chat with Bugdata on WhatsApp"><span>WhatsApp</span><ArrowUpRight size={16}/></a><Footer/></>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) { return <span className="eyebrow"><i/> {children}</span>; }
export function ButtonLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  const className = `button ${dark ? "button-dark" : "button-light"}`;
  const content = <>{children}<ArrowUpRight size={16}/></>;
  return href.endsWith(".html") ? <a className={className} href={href}>{content}</a> : <Link className={className} href={href}>{content}</Link>;
}

export const pillars = [
  { n: "01", eyebrow: "OPERATIONS SYSTEMS", title: "Automate sales and admin work.", desc: "Connect lead capture, follow-ups, routine admin and customer-service handoffs into systems your team can manage.", href: "/solutions/operations", image: "ops", list: ["Automated sales & lead follow-up", "Admin tasks & reminders", "Customer enquiry routing", "AI support with human handover"] },
  { n: "02", eyebrow: "DIGITAL FOUNDATIONS", title: "Build a digital home for your business.", desc: "Create clear, useful websites and tools customers can rely on.", href: "/solutions/digital", image: "digital", list: ["Business websites", "Web applications", "Bookings & e-commerce", "Hosting, care & integration"] },
  { n: "03", eyebrow: "GROWTH & PR SYSTEMS", title: "Help the right customers find you.", desc: "Pair digital marketing with practical PR and communication workflows that keep campaigns clear and consistent.", href: "/solutions/growth", image: "growth", list: ["PR & campaign workflows", "Content & social support", "Search visibility", "Email marketing"] },
];

type Project = { title: string; status: string; cat: string; desc: string; tone: string; image?: string; imageAlt?: string; href: string; linkLabel: string; external: boolean };
export const projects: Project[] = [
  { title: "Tamed Marketers", status: "CLIENT WEBSITE", cat: "Stationery & supplies", desc: "An online storefront for stationery, school furniture and workplace supplies, with product browsing and quote requests.", tone: "project-one", image: "/images/tamed-marketers-site.webp", imageAlt: "Tamed Marketers website showcasing stationery and workplace supplies", href: "https://www.tamedmarketers.co.zw/", linkLabel: "Visit Tamed Marketers", external: true },
  { title: "Mazie Engineering", status: "CLIENT WEBSITE", cat: "Metalwork & fabrication", desc: "A service site for made-to-measure metalwork, from gates and frames to tank stands and outdoor furniture.", tone: "project-two", image: "/images/mazie-engineering-site.webp", imageAlt: "Mazie Engineering website for custom metalwork and fabrication", href: "https://www.maziewelders.co.zw/", linkLabel: "Visit Mazie Engineering", external: true },
  { title: "FirstMeals", status: "CLIENT WEBSITE", cat: "Food & hospitality", desc: "A Bulawayo delicatessen website with menu highlights, collection-order guidance and Sterling Plaza location details.", tone: "project-three", image: "/images/firstmeals-site.webp", imageAlt: "FirstMeals Bulawayo delicatessen website with restaurant menu and food imagery", href: "https://www.firstmeals.co.zw/", linkLabel: "Visit FirstMeals", external: true },
  { title: "Car Finder", status: "LIVE PRODUCT", cat: "Vehicle discovery", desc: "A live vehicle-discovery platform for cars for sale and rent across Zimbabwe.", tone: "project-one", image: "/images/carfinder-project.webp", imageAlt: "Car Finder website with vehicle search for Zimbabwe", href: "https://carfinder.co.zw/", linkLabel: "Explore Car Finder", external: true },
  { title: "StockPilot", status: "PRODUCT CONCEPT", cat: "Retail operations", desc: "A proposed stock and sales tool for shops to track day-to-day retail activity. This is a concept, not a client launch.", tone: "project-two", href: "/contact", linkLabel: "Discuss retail systems", external: false },
  { title: "Bugdata Agentic OS", status: "WORKING CONCEPT", cat: "AI-assisted operations", desc: "An evolving interface concept for coordinating AI-assisted workflows while keeping people in control.", tone: "project-three", href: "/contact", linkLabel: "Discuss an operations workflow", external: false },
];

export function Rail({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const scroll = (left: number) => ref.current?.scrollBy({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return <div className="rail-wrap"><p className="rail-hint" id={`${id}-hint`}>Swipe or scroll to explore these cards.</p><div className="rail-controls"><button aria-label={`Scroll ${label} left`} aria-controls={id} onClick={() => scroll(-360)}><ChevronLeft/></button><button aria-label={`Scroll ${label} right`} aria-controls={id} onClick={() => scroll(360)}><ChevronRight/></button></div><div className="rail" id={id} role="region" aria-roledescription="carousel" aria-label={label} aria-describedby={`${id}-hint`} tabIndex={0} ref={ref}>{children}</div></div>;
}

export function ProjectCard({ project }: { project: typeof projects[number] }) {
  const visual = project.image ? <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" decoding="async"/> : <div className="project-window" aria-hidden="true"><span/><span/><span/><div className="window-lines"><i/><i/><i/><i/></div><div className="window-block"/></div>;
  const link = project.external ? <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{project.linkLabel} <ArrowUpRight size={15}/><span className="sr-only"> (opens in a new tab)</span></a> : <Link className="text-link" href={project.href}>{project.linkLabel} <ArrowUpRight size={15}/></Link>;
  return <article className="project-card"><div className={`project-art ${project.tone}`}>{visual}<span className="status-tag">{project.status}</span></div><div className="project-copy"><span className="eyebrow">{project.cat}</span><h3>{project.title}</h3><p>{project.desc}</p>{link}</div></article>;
}

export function PillarCard({ item }: { item: typeof pillars[number] }) {
  return <article className="pillar-card"><div className={`pillar-visual ${item.image}`}><span className="pillar-index">{item.n}</span><div className="visual-orbit"><i/><i/><i/><i/></div><span className="visual-caption">{item.eyebrow}</span></div><div className="pillar-copy"><Eyebrow>{item.eyebrow}</Eyebrow><h3>{item.title}</h3><p>{item.desc}</p><ul>{item.list.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul><Link className="text-link" href={item.href}>Explore this service <ArrowUpRight size={15}/></Link></div></article>;
}
