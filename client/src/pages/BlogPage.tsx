import { ArrowUpRight, Clock3, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { ButtonLink, Eyebrow, Shell } from "@/components/Site";

const articles = [
  {
    number: "01",
    category: "CUSTOMER EXPERIENCE",
    read: "4 MIN READ",
    title: "WhatsApp enquiries go quiet. What should happen next?",
    intro: "A new enquiry is not the end of the customer journey. It is the start of a small process that needs an owner.",
    body: [
      ["Respond while the conversation is still warm", "Set a realistic response window and make sure someone owns incoming enquiries. A quick acknowledgement is useful, even when a full answer needs more time."],
      ["Capture the details once", "Record the customer's name, what they need, the product or service they asked about and the next action. Avoid relying on one person's memory or scattered chat history."],
      ["Agree a respectful follow-up", "If the customer has not replied, send one relevant follow-up at an appropriate time. Make it easy for them to say they are no longer interested. Do not turn reminders into pressure."],
      ["Keep a human in the loop", "Automation can organise information and prepare reminders. A person should handle unusual requests, complaints, sensitive details and important decisions."]
    ],
    takeaway: "The useful system is not endless messaging. It is a clear next step, an owner and a record of what happened."
  },
  {
    number: "02",
    category: "OPERATIONS",
    read: "5 MIN READ",
    title: "What should a small business automate first?",
    intro: "The best first automation is usually a repeated task with clear rules, a visible cost and a low risk when something needs human review.",
    body: [
      ["Start by noticing repetition", "For one week, write down tasks that happen again and again: copying enquiry details, sending routine confirmations, preparing reminders or moving information between tools."],
      ["Measure the friction, not the hype", "Ask how often the task happens, how long it takes and what goes wrong when it is delayed. A simple process map is often more useful than choosing software immediately."],
      ["Choose a safe, narrow first step", "A good starting point might be sorting incoming enquiries or preparing a reminder for a staff member to review. Avoid automating payments, sensitive decisions or customer commitments without proper controls."],
      ["Test with real exceptions", "Check incomplete information, duplicate requests and unusual cases. Decide who receives an alert and how the team can pause or correct the workflow."]
    ],
    takeaway: "Automate one bottleneck, prove that it works and improve it before connecting more systems."
  },
  {
    number: "03",
    category: "WEBSITES & SEARCH",
    read: "4 MIN READ",
    title: "Before you pay for website traffic, fix these basics",
    intro: "More visitors will not solve a confusing website. Make it easy for the right person to understand your offer and take the next step.",
    body: [
      ["Say what the business does", "Use a clear opening message that names the service, audience or problem. Visitors should not have to decode a slogan to understand what is offered."],
      ["Make contact obvious", "Show a working phone, WhatsApp or enquiry route. Check the links on a real mobile phone and make sure the contact details are consistent."],
      ["Answer the questions customers ask", "Explain the service area, process, opening hours, important conditions and what happens after someone enquires. Useful information builds confidence."],
      ["Check the mobile experience", "Read the page on a small screen. Look for tiny text, crowded buttons, slow-loading images and forms that are difficult to complete."]
    ],
    takeaway: "A website should make the next action clear before you spend more money sending people to it."
  }
];

export default function BlogPage() {
  return <Shell><main className="editorial-blog">
    <section className="page-intro container"><Eyebrow>BUGDATA JOURNAL · PRACTICAL NOTES</Eyebrow><h1>Better systems start<br/><em>with better questions.</em></h1><p>Ideas for business owners who want fewer dropped enquiries, less repetitive admin and digital tools that solve real problems.</p></section>
    <section className="container editorial-blog-feature">
      <div><span className="editorial-blog-kicker">THE BUGDATA POINT OF VIEW</span><h2>Technology is useful<br/>when the work gets <em>easier.</em></h2><p>We write about the practical decisions behind websites, customer journeys and business operations. No magic promises. Just clear ways to find friction and improve the next step.</p><Link className="text-link" href="/solutions/operations">Explore operations systems <ArrowUpRight size={15}/></Link></div>
      <div className="editorial-blog-index"><span>FIELD NOTES</span><strong>01—03</strong><small>Customer experience<br/>Operations<br/>Websites & search</small></div>
    </section>
    <section className="container editorial-articles"><div className="editorial-section-head"><div><Eyebrow>READ THE LATEST</Eyebrow><h2>Practical ideas.<br/><em>Useful next steps.</em></h2></div><p>Start with the challenge closest to your business.</p></div>
      {articles.map(article=><article className="editorial-article" key={article.number} id={`article-${article.number}`}>
        <div className="editorial-article-meta"><span>{article.number}</span><span>{article.category}</span><span><Clock3 size={13}/>{article.read}</span></div>
        <div className="editorial-article-content"><h3>{article.title}</h3><p className="editorial-article-intro">{article.intro}</p><div className="editorial-article-body">{article.body.map(([heading,copy])=><section key={heading}><h4>{heading}</h4><p>{copy}</p></section>)}</div><div className="editorial-article-takeaway"><b>THE TAKEAWAY</b><p>{article.takeaway}</p></div></div>
      </article>)}
    </section>
    <section className="container editorial-blog-cta"><div><Eyebrow>HAVE A BOTTLENECK TO SOLVE?</Eyebrow><h2>Let's make the next step<br/><em>clear and practical.</em></h2><p>Tell us where enquiries, admin or customer handovers are getting stuck.</p></div><ButtonLink href="/contact" dark>Talk to Bugdata <MessageCircle size={16}/></ButtonLink></section>
  </main></Shell>;
}
