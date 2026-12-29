export const LOGO_URL =
  "https://base44.app/api/apps/6b316a9bb516aaafb838d995/files/mp/public/6b316a9bb516aaafb838d995/a9d16bbc9e912b6ae08ffdef4d478731_bugdata-logo.png";
export const WHATSAPP_URL = "https://wa.me/263717051860";
export const PHONE_DISPLAY = "+263 71 705 1860";
export const HERO_IMAGE =
  "https://media.base44.com/images/public/6b316a9bb516aaafb838d995/a3278a74bb5809832514a133f1bcb566_generated_365b2944.png";
export const PROCESS_IMAGE =
  "https://media.base44.com/images/public/6b316a9bb516aaafb838d995/c83a51b8a30835ee7383efccf5c32421_generated_46b35ec2.png";

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Automations", to: "/automations" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const STATS = [
  { label: "Service lines", value: "03" },
  { label: "Client builds live", value: "04" },
  { label: "Live products", value: "01" },
  { label: "Step process", value: "06" },
];

export const PROBLEMS = [
  {
    index: "01",
    tag: "Enquiries",
    title: "Good enquiries go cold.",
    body: "Messages arrive after hours, get buried, or never receive a useful follow-up. The customer moves on and the cost never shows on any report.",
  },
  {
    index: "02",
    tag: "Admin",
    title: "Admin eats the day.",
    body: "The same details are typed, copied, checked and chased again and again. Nobody owns it because everybody is already busy doing it.",
  },
  {
    index: "03",
    tag: "Discovery",
    title: "Customers cannot choose you.",
    body: "People struggle to find your business, or to understand why they should trust it over the next option on their list.",
  },
];

export const SERVICES = [
  {
    slug: "digital",
    index: "01",
    label: "Digital foundations",
    title: "Websites that turn visits into enquiries.",
    blurb:
      "Give customers a clear place to understand what you do, trust your business and take the next step.",
    bullets: ["Business websites", "Web applications and online shops", "Clear enquiry and booking journeys"],
    detail: {
      eyebrow: "Website & digital foundations",
      heading: "Build a digital foundation you can grow on.",
      intro:
        "A clear website helps people understand your business and what to do next. A web application goes further, supporting a specific task or workflow. We help choose the right level of digital foundation.",
      blocks: [
        {
          label: "Business website",
          title: "Be clear. Be findable.",
          body: "Present your business, services, contact details and next steps in a professional, accessible way.",
          bullets: [
            "Business sites and landing pages",
            "Service and location information",
            "Search-friendly content",
            "Contact or enquiry forms",
          ],
        },
        {
          label: "Web application",
          title: "Make a process work online.",
          body: "A custom application supports a defined customer or internal workflow beyond an informational website.",
          bullets: [
            "Booking or e-commerce flows",
            "Data and account features, if built",
            "Integrations chosen for the task",
            "Maintenance and hosting options",
          ],
        },
      ],
      foundations: [
        "Business websites",
        "Landing pages",
        "E-commerce",
        "Bookings",
        "Web applications",
        "Domain setup",
        "Hosting",
        "Maintenance",
        "Integrations",
      ],
    },
  },
  {
    slug: "operations",
    index: "02",
    label: "Operations systems",
    title: "Automation that follows up for you.",
    blurb:
      "Connect enquiries, reminders and repetitive admin so fewer important tasks depend on memory.",
    bullets: ["Lead capture and follow-up", "Admin and task automation", "Customer support workflows"],
    detail: {
      eyebrow: "Operations & automation",
      heading: "Make the work move without being pushed.",
      intro:
        "Most delay is not laziness. It is a handoff with nobody watching it. We map how work actually travels through your business, then connect the steps that keep stalling.",
      blocks: [
        {
          label: "Capture & follow-up",
          title: "No enquiry left sitting.",
          body: "Every message lands in one place, gets a clear owner, and receives a response even when the office is closed.",
          bullets: [
            "One shared inbox for enquiries",
            "Automatic acknowledgements",
            "Reminders for unanswered leads",
            "Simple record of what happened next",
          ],
        },
        {
          label: "Admin automation",
          title: "Stop retyping the same details.",
          body: "Capture information once, then make it available wherever the work happens instead of copying it between tools.",
          bullets: [
            "Quotes and invoices from one record",
            "Recurring tasks that create themselves",
            "Stock and job tracking that stays current",
            "Reports assembled without a spreadsheet hunt",
          ],
        },
      ],
      foundations: [
        "Lead capture",
        "Follow-up sequences",
        "Task automation",
        "Shared inboxes",
        "Quotes and invoices",
        "Job tracking",
        "Stock records",
        "Reporting",
        "Support workflows",
      ],
    },
  },
  {
    slug: "growth",
    index: "03",
    label: "Search & content",
    title: "Help the right people find you.",
    blurb:
      "Make your business easier to discover and give customers useful reasons to choose you.",
    bullets: ["Search visibility and SEO", "Useful website content", "Marketing and communication systems"],
    detail: {
      eyebrow: "Search & content",
      heading: "Be the obvious answer when someone searches.",
      intro:
        "Visibility is not a trick. It comes from being clear about what you do, where you do it, and why you are worth the call. We build that into the site itself.",
      blocks: [
        {
          label: "Search visibility",
          title: "Found by people already looking.",
          body: "Technical structure, page titles, location detail and content that answers the questions customers actually type.",
          bullets: [
            "Search-friendly site structure",
            "Service and location pages",
            "Google Business Profile guidance",
            "Performance and accessibility basics",
          ],
        },
        {
          label: "Content & communication",
          title: "Reasons to choose you.",
          body: "Plain, useful content that answers objections before they are raised, plus the channels to keep the conversation going.",
          bullets: [
            "Service and pricing explanations",
            "Proof of work and case notes",
            "Email and WhatsApp templates",
            "A simple publishing rhythm",
          ],
        },
      ],
      foundations: [
        "SEO structure",
        "Service pages",
        "Location pages",
        "Google Business Profile",
        "Content planning",
        "Case notes",
        "Email templates",
        "WhatsApp flows",
        "Analytics basics",
      ],
    },
  },
];

export const OUTCOMES = [
  {
    index: "01",
    title: "Less retyping",
    body: "Capture useful information once and make it available where the work happens.",
  },
  {
    index: "02",
    title: "Fewer repeated questions",
    body: "Give customers clear information and guide common requests to the right next step.",
  },
  {
    index: "03",
    title: "More reliable follow-up",
    body: "Use reminders and connected workflows to help important tasks keep moving.",
  },
];

export const WORK = [
  {
    tag: "Client website",
    sector: "Stationery & supplies",
    title: "Tamed Marketers",
    blurb:
      "An online storefront for stationery, school furniture and workplace supplies, with product browsing and quote requests.",
    image: "https://www.bugdata.co.zw/images/tamed-marketers-site.webp",
    href: "https://www.tamedmarketers.co.zw/",
    linkLabel: "Visit Tamed Marketers",
    status: "Live",
  },
  {
    tag: "Client website",
    sector: "Metalwork & fabrication",
    title: "Mazie Engineering",
    blurb:
      "A service site for made-to-measure metalwork, from gates and frames to tank stands and outdoor furniture.",
    image: "https://www.bugdata.co.zw/images/mazie-engineering-site.webp",
    href: "https://www.maziewelders.co.zw/",
    linkLabel: "Visit Mazie Engineering",
    status: "Live",
  },
  {
    tag: "Client website",
    sector: "Food & hospitality",
    title: "FirstMeals",
    blurb:
      "A Bulawayo delicatessen website with menu highlights, collection-order guidance and Sterling Plaza location details.",
    image: "https://www.bugdata.co.zw/images/firstmeals-site.webp",
    href: "https://www.firstmeals.co.zw/",
    linkLabel: "Visit FirstMeals",
    status: "Live",
  },
  {
    tag: "Live product",
    sector: "Vehicle discovery",
    title: "Car Finder",
    blurb: "A live vehicle-discovery platform for cars for sale and rent across Zimbabwe.",
    image: "https://www.bugdata.co.zw/images/carfinder-project.webp",
    href: "https://carfinder.co.zw/",
    linkLabel: "Explore Car Finder",
    status: "Live",
  },
  {
    tag: "Product concept",
    sector: "Retail operations",
    title: "StockPilot",
    blurb:
      "A proposed stock and sales tool for shops to track day-to-day retail activity. This is a concept, not a client launch.",
    href: "/contact",
    linkLabel: "Discuss retail systems",
    status: "Concept",
  },
  {
    tag: "Working concept",
    sector: "AI-assisted operations",
    title: "Bugdata Agentic OS",
    blurb:
      "An evolving interface concept for coordinating AI-assisted workflows while keeping people in control.",
    href: "/contact",
    linkLabel: "Discuss an operations workflow",
    status: "Concept",
  },
];

export const PROCESS = [
  { index: "01", title: "Understand the business", body: "Learn how the work runs and what the team needs." },
  { index: "02", title: "Identify friction", body: "Find the repeated tasks, handoffs and delays." },
  { index: "03", title: "Design a practical solution", body: "Choose an approach that fits the business and its capacity." },
  { index: "04", title: "Build and implement", body: "Deliver the agreed system with clear scope." },
  { index: "05", title: "Test and improve", body: "Review how the approach works in practice." },
  { index: "06", title: "Support the client", body: "Discuss maintenance and next steps openly." },
];

export const FAQS = [
  {
    q: "What does Bugdata actually do?",
    a: "We build websites and connected systems that help businesses capture enquiries, follow up and reduce repetitive admin.",
  },
  {
    q: "Do I need to know what needs fixing?",
    a: "No. Start by describing what keeps getting delayed, repeated or forgotten. We will help identify a practical first step.",
  },
  {
    q: "Will I know the price before work begins?",
    a: "Yes. We agree the plan, scope and price with you before building begins.",
  },
  {
    q: "Can we start with just one problem?",
    a: "That is often the best way to begin. Fix one bottleneck, learn from it, then decide what should come next.",
  },
];

export const DIAGNOSIS_DRAGS = [
  { value: "enquiries", label: "Enquiries going cold", hint: "Messages missed, buried or never followed up" },
  { value: "admin", label: "Repetitive admin", hint: "The same details typed and chased again and again" },
  { value: "discovery", label: "Customers cannot find us", hint: "No clear place to understand or trust the business" },
  { value: "other", label: "Something else", hint: "Tell us in your own words on the next step" },
];

export const TEAM_SIZES = ["Just me", "2–5 people", "6–20 people", "21+ people"];

export const SERVICE_OPTIONS = [
  "Website or digital foundation",
  "Automation and operations",
  "Search and content",
  "Not sure yet — help me choose",
];