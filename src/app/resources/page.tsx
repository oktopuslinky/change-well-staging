import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, SectionHeading, IconBadge } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { Icon } from "@/lib/icons";
import { articles, resourceLinks } from "@/content/site";

export const metadata: Metadata = {
  title: "Resources & Research",
  description: "Research-informed articles on happiness, gratitude, depression, trauma, relationships, ADHD, anxiety, and heart rate variability.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Learn with us" title="Resources &amp; research" intro="Short, research-informed reflections by Dr. Diann Sanford and the Change-Well team on the science behind well-being, relationships, and healing." />
      <Section tone="cream">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link key={a.slug} href={`/resources/${a.slug}`} className="card group flex flex-col p-7 transition hover:-translate-y-1.5">
                <IconBadge name={a.icon as never} />
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-olive">{a.category}</p>
                <h2 className="mt-1 font-display text-lg text-navy leading-snug">{a.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink line-clamp-4">{a.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-olive">Read more<Icon.arrow width={16} height={16} className="transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <SectionHeading eyebrow="Curated links" title="Outside resources we trust" intro="A hand-picked collection of talks, articles, and tools Dr. Sanford and the Change-Well team recommend for deeper learning and support." />

          <div className="mt-10 rounded-2xl border border-olive/20 bg-olive-050 p-6 sm:p-7">
            <p className="eyebrow mb-2">Psychological evaluations</p>
            <p className="text-sm leading-relaxed text-ink sm:text-base">
              Dr. Sanford is trained in a variety of assessments and qualified to conduct a wide range of testing, diagnosing, and reporting — serving patients directly, physicians (for pre-surgical assessments and diagnosis clarification), and other groups such as Child Protective Services.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resourceLinks.map((group) => (
              <div key={group.heading} className="card flex flex-col p-6">
                <h3 className="font-display text-lg text-navy">{group.heading}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex gap-2 text-sm leading-snug text-ink hover:text-navy">
                        <Icon.arrow width={15} height={15} className="mt-1 shrink-0 -rotate-45 text-olive transition group-hover:translate-x-0.5" />
                        <span className="hover:underline">{l.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <figure className="mx-auto mt-16 max-w-2xl text-center">
            <blockquote className="font-display text-2xl italic leading-relaxed text-navy sm:text-3xl">
              &ldquo;Don&rsquo;t judge each day by the harvest you reap but by the seeds that you plant.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold uppercase tracking-wider text-olive">— Robert Louis Stevenson</figcaption>
          </figure>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
