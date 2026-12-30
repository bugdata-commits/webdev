const groups = [
  { title: "Social media management", note: "Starting packages", tiers: [
    ["Essential", "$50", "Profile optimisation, 8 posts, captions and monthly overview."],
    ["Consistency", "$150", "12–16 posts, content calendar, community replies and monthly report."],
    ["Growth", "$400", "20 posts, short-form content planning, campaign coordination and engagement reporting."],
    ["Full-service", "$800", "Multi-platform management, 30 content pieces, campaign direction, community management and monthly strategy review."],
  ]},
  { title: "Copywriting", note: "Per project / package", tiers: [
    ["Quick Copy", "$25", "One short promotional caption, product description or business message."],
    ["Content Pack", "$100", "A set of social captions, email copy or website section copy."],
    ["Brand Voice", "$250", "Website page copy, brand messaging and a coordinated content set."],
    ["Campaign Suite", "$500", "Campaign messaging, landing page copy, email sequence and multi-channel content."],
  ]},
  { title: "Content strategy", note: "Starting packages", tiers: [
    ["Direction", "$50", "Audience and channel review with practical content recommendations."],
    ["Content Plan", "$150", "Monthly calendar, content pillars, topics and publishing plan."],
    ["Growth Engine", "$400", "Quarterly strategy, campaign themes, formats and performance review."],
    ["Editorial Partner", "$800", "Ongoing editorial planning, campaign architecture, content governance and strategic reporting."],
  ]},
  { title: "SEO specialist", note: "Starting packages", tiers: [
    ["SEO Starter", "$50", "Basic audit, keyword research and priority on-page fixes."],
    ["Local Search", "$250", "Local keyword map, Google Business Profile guidance and key page optimisation."],
    ["SEO Growth", "$600", "Technical and content audit, page optimisation, internal linking and monthly reporting."],
    ["SEO Authority", "$1,200", "Broader technical SEO, content roadmap, authority development and ongoing performance analysis."],
  ]},
  { title: "Paid media specialist", note: "Starting packages", tiers: [
    ["Campaign Launch", "$100", "Campaign setup, audience definition, tracking checks and launch support."],
    ["Campaign Care", "$500", "Ongoing optimisation for one platform and regular performance reporting."],
    ["Multi-channel Growth", "$1,500", "Multi-campaign management, creative testing, budget pacing and conversion analysis."],
    ["Performance Partner", "$4,000", "Multi-platform strategy, advanced testing, funnel optimisation and executive performance reporting."],
  ]},
  { title: "Marketing analysis", note: "Starting packages", tiers: [
    ["Snapshot", "$50", "Review of key channels and a concise findings summary."],
    ["Market Review", "$150", "Competitor, audience and channel review with actionable recommendations."],
    ["Growth Insights", "$400", "Campaign and funnel analysis, KPI dashboard and growth opportunities."],
    ["Strategic Intelligence", "$800", "In-depth market and performance analysis, forecasting scenarios and strategic recommendations."],
  ]},
];
const websites = [
  ["Launch", "$24.99", "One-page business presence, mobile-friendly layout, contact links and launch guidance."],
  ["Starter", "$49.97", "Up to 3 pages, responsive design, contact form and essential on-page SEO."],
  ["Small Business", "$99.98", "Up to 5 pages, service or product sections, enquiry routing and social links."],
  ["Business", "$300", "Up to 8 pages, expanded content structure, stronger SEO foundations and analytics setup."],
  ["Professional", "$600", "Up to 15 pages, tailored design, richer integrations and content support."],
  ["Enterprise", "$1,000", "Custom multi-page website, advanced functionality, integrations and launch support."],
];
function PackageCard({ tier, index, note, website = false }) {
  const [name, price, description] = tier;
  return <article className="flex min-w-0 flex-col border border-[hsl(var(--ink))]/10 bg-[hsl(var(--ink-soft))] p-5 sm:p-6">
    <span className="bd-mono text-[hsl(var(--violet))]">{String(index + 1).padStart(2, "0")}</span>
    <h4 className="mt-4 text-lg font-medium text-[hsl(var(--paper))]">{name}</h4>
    <strong className="mt-3 text-3xl font-semibold tracking-tight text-[hsl(var(--violet))]">{price}</strong>
    <span className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[hsl(var(--paper))]/40">{website ? "One-time build package" : note}</span>
    <p className="mt-4 flex-1 text-sm leading-relaxed text-[hsl(var(--paper))]/60">{description}</p>
    {website && <ul className="my-4 space-y-2 border-t border-[hsl(var(--paper))]/10 pt-4 text-xs text-[hsl(var(--paper))]/60"><li>Mobile-responsive design</li><li>Free hosting included</li><li>Contact / WhatsApp integration</li></ul>}
    <a className="mt-5 inline-flex items-center justify-between border-t border-[hsl(var(--paper))]/10 pt-4 text-xs font-semibold text-[hsl(var(--violet))] transition-colors hover:text-[hsl(var(--paper))]" href="https://www.paynow.co.zw/bug" target="_blank" rel="noopener noreferrer">Pay via Paynow <span aria-hidden="true">↗</span></a>
  </article>;
}
export default function HomePricing() {
  return <section id="pricing" className="border-y border-[hsl(var(--paper))]/10 bg-[hsl(var(--ink-soft))] text-[hsl(var(--paper))]">
    <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="bd-mono text-[hsl(var(--violet))]">CLEAR OPTIONS · CLEAR STARTING POINTS</span>
        <h2 className="bd-display mt-5 text-4xl sm:text-5xl lg:text-6xl">Choose the support.<br/><span className="text-[hsl(var(--violet))]">See the price.</span></h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[hsl(var(--paper))]/55">Browse our packages and compare the starting scope before getting in touch. Confirm inclusions, timing and any recurring or third-party costs before payment.</p>
      </div>
      <div className="mb-16">
        <div className="mb-6 max-w-3xl"><span className="bd-mono text-[hsl(var(--violet))]/70">01 / WEBSITE DESIGN & HOSTING</span><h3 className="mt-3 text-2xl font-medium sm:text-3xl">Build your business online.</h3><p className="mt-3 text-sm leading-7 text-[hsl(var(--paper))]/50">Every website package includes free hosting. Domain registration, renewals, premium integrations and other third-party costs are confirmed separately where applicable.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{websites.map((tier, index) => <PackageCard key={tier[0]} tier={tier} index={index} website />)}</div>
      </div>
      {groups.map((group, groupIndex) => <div className="mb-16 last:mb-0" key={group.title}>
        <div className="mb-6 max-w-3xl"><span className="bd-mono text-[hsl(var(--violet))]/70">{String(groupIndex + 2).padStart(2, "0")} / SERVICE PACKAGES</span><h3 className="mt-3 text-2xl font-medium sm:text-3xl">{group.title}</h3><p className="mt-3 text-sm leading-7 text-[hsl(var(--paper))]/50">{group.note}. Final deliverables and timing are confirmed in your project scope.</p></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{group.tiers.map((tier, index) => <PackageCard key={tier[0]} tier={tier} index={index} note={group.note.toLowerCase()} />)}</div>
      </div>)}
      <div className="mt-14 border border-[hsl(var(--violet))]/35 bg-[hsl(var(--ink))] p-5 sm:p-7">
        <p className="max-w-4xl text-xs leading-6 text-[hsl(var(--paper))]/60"><strong className="text-[hsl(var(--paper))]">Payment note:</strong> Paynow currently opens Bugdata’s dedicated bill-payment page. Enter the agreed package amount and include the package name or invoice reference. This is a manual bill-payment step, not an automatically pre-filled package checkout.</p>
        <a href="/pricing" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[hsl(var(--violet))]">View pricing and scope notes <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}
