export default function PostBody({ post }) {
  return (
    <article className="mx-auto max-w-3xl">
      <p className="text-lg leading-relaxed text-[hsl(var(--paper))]/70">{post.intro}</p>

      <div className="mt-10 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-[1.35rem] font-medium leading-snug tracking-tight text-[hsl(var(--paper))] sm:text-[1.6rem]">
              {section.heading}
            </h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[0.95rem] leading-relaxed text-[hsl(var(--paper))]/60">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.list ? (
              <ul className="mt-5 space-y-2.5 border-l border-[hsl(var(--paper))]/15 pl-5">
                {section.list.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-[hsl(var(--paper))]/55">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <div className="mt-12 border border-[hsl(var(--mint))]/30 bg-[hsl(var(--mint))]/[0.06] p-6">
        <p className="bd-mono text-[9px] text-[hsl(var(--mint))]">In short</p>
        <ul className="mt-4 space-y-2.5">
          {post.takeaways.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[hsl(var(--paper))]/70">
              <span className="mt-[8px] h-1 w-1 shrink-0 bg-[hsl(var(--mint))]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}