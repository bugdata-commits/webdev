export const BANNER_SIZES = [
  { code: "A4", mm: "210 × 297 mm" },
  { code: "A3", mm: "297 × 420 mm" },
  { code: "A2", mm: "420 × 594 mm" },
  { code: "A1", mm: "594 × 841 mm" },
  { code: "A0", mm: "841 × 1189 mm" },
];

export const SHOP_PRODUCTS = [
  {
    slug: "website-design",
    tag: "Digital",
    icon: "globe",
    title: "Website design & build",
    blurb:
      "A clear, fast, mobile-first website that explains what you do and turns visitors into enquiries.",
    includes: ["Copy and structure guidance", "Mobile and desktop layouts", "Enquiry forms and WhatsApp", "Search-friendly build"],
    detail: "Quoted per site",
  },
  {
    slug: "online-store",
    tag: "Digital",
    icon: "bag",
    title: "Online store",
    blurb:
      "Sell online with product pages, delivery options and a checkout that works on a phone in low bandwidth.",
    includes: ["Product and category setup", "Cart and checkout", "Delivery and collection rules", "Order notifications"],
    detail: "Quoted per catalogue",
  },
  {
    slug: "seo",
    tag: "Growth",
    icon: "search",
    title: "Search engine optimisation",
    blurb:
      "Be found by people already looking for what you sell, in the places you actually serve.",
    includes: ["Technical and content audit", "Service and location pages", "Google Business Profile", "Monthly visibility report"],
    detail: "Monthly retainer",
  },
  {
    slug: "hosting",
    tag: "Digital",
    icon: "server",
    title: "Hosting & care",
    blurb:
      "Fast, secure hosting with updates, backups and someone to call when something breaks.",
    includes: ["Managed hosting and SSL", "Weekly backups", "Uptime and security monitoring", "Content updates"],
    detail: "Monthly or annual",
  },
  {
    slug: "domain-email",
    tag: "Digital",
    icon: "mail",
    title: "Domain & business email",
    blurb:
      "A proper business address, with branded email that lands in inboxes instead of spam folders.",
    includes: ["Domain registration", "Business mailboxes", "DNS and security records", "Signature and alias setup"],
    detail: "Annual",
  },
  {
    slug: "branding",
    tag: "Brand",
    icon: "palette",
    title: "Brand identity",
    blurb:
      "A logo, colours and typography that hold together everywhere, from a signboard to an invoice.",
    includes: ["Logo and mark", "Colour and type system", "Social and print templates", "Brand usage sheet"],
    detail: "Fixed project fee",
  },
  {
    slug: "banners",
    tag: "Print",
    icon: "printer",
    title: "Banners & large format print",
    blurb:
      "Pull-up banners, backdrops and signage printed from A4 up to A0, designed to match your brand.",
    includes: ["Design and proof", "A4 to A0 sizes", "Pull-up or rigid options", "Delivery in Harare and Bulawayo"],
    detail: "Quoted per size",
  },
  {
    slug: "automation-setup",
    tag: "Systems",
    icon: "workflow",
    title: "Automation setup",
    blurb:
      "We connect the tools you already use so enquiries, invoices and reminders stop depending on memory.",
    includes: ["Workflow mapping", "Tool connections", "Reminders and handoffs", "Team walkthrough"],
    detail: "Fixed project fee",
  },
];

export const SERVICE_TIERS = [
  {
    index: "01",
    name: "Visibility",
    tagline: "Be found by the people already searching.",
    bestFor: "Businesses with a website that nobody visits yet.",
    includes: [
      "Website and technical audit",
      "Google Business Profile setup",
      "Service and location page structure",
      "Basic on-page SEO",
      "Monthly visibility report",
      "WhatsApp and enquiry routing",
    ],
    cadence: "Monthly retainer",
  },
  {
    index: "02",
    name: "Growth",
    tagline: "Turn attention into enquiries you can answer.",
    bestFor: "Businesses getting traffic but losing it before the sale.",
    includes: [
      "Everything in Visibility",
      "Landing pages for each service",
      "Content calendar and copywriting",
      "Paid search and social campaigns",
      "Lead capture and follow-up automation",
      "Conversion and enquiry reporting",
    ],
    cadence: "Monthly retainer",
    featured: true,
  },
  {
    index: "03",
    name: "Scale",
    tagline: "A system that sells while you work.",
    bestFor: "Teams ready to run marketing as a process, not a scramble.",
    includes: [
      "Everything in Growth",
      "Full funnel tracking and dashboards",
      "CRM and automation integration",
      "Multi-channel campaigns",
      "Quarterly strategy sessions",
      "Priority support and training",
    ],
    cadence: "Quarterly engagement",
  },
];

export const AUTOMATION_GROUPS = [
  {
    index: "01",
    title: "Enquiries & sales",
    blurb: "Every message answered, routed and followed up without someone remembering to.",
    items: [
      "Instant acknowledgement on every enquiry",
      "Routing to the right person by service or location",
      "Follow-up reminders when nobody replies",
      "Quotation generated from a form",
      "Abandoned enquiry nudges",
      "WhatsApp auto-replies outside working hours",
    ],
  },
  {
    index: "02",
    title: "Admin & documents",
    blurb: "Stop retyping the same details into a second and third document.",
    items: [
      "Invoices and receipts from one record",
      "Contracts and letters from templates",
      "Digital signatures and approvals",
      "Document filing and naming",
      "Expense capture from a photo",
      "Reports assembled on a schedule",
    ],
  },
  {
    index: "03",
    title: "Operations",
    blurb: "Work moves forward on its own, with fewer phone calls to check status.",
    items: [
      "Job scheduling and technician dispatch",
      "Low stock and reorder alerts",
      "Equipment servicing reminders",
      "Delivery and installation tracking",
      "Timesheets and job cards",
      "Quality checks and sign-off",
    ],
  },
  {
    index: "04",
    title: "Customers",
    blurb: "Consistent communication, without the admin of writing each message.",
    items: [
      "Onboarding sequences for new clients",
      "Review and testimonial requests",
      "Renewal and warranty reminders",
      "Loyalty and repeat-purchase prompts",
      "Support ticket intake and status updates",
      "Knowledge base answers for common questions",
    ],
  },
  {
    index: "05",
    title: "Money",
    blurb: "Fewer late payments and less month-end panic.",
    items: [
      "Payment reminders before and after due dates",
      "Bank reconciliation support",
      "Subscription and retainer billing",
      "Debtor ageing reports",
      "Budget and spend alerts",
      "Purchase order approvals",
    ],
  },
  {
    index: "06",
    title: "People & reporting",
    blurb: "The team knows what is expected, and you see it without asking.",
    items: [
      "Onboarding checklists for new staff",
      "Leave requests and approvals",
      "Attendance and shift records",
      "Weekly KPI dashboards",
      "Task handovers between departments",
      "Audit trail of who changed what",
    ],
  },
];

export const AUTOMATION_COUNT = AUTOMATION_GROUPS.reduce((total, group) => total + group.items.length, 0);