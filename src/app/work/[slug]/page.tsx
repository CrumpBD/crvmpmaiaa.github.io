import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/app/TopBar";
import { SITE_URL, shareCard } from "@/app/site";
import { Arrow } from "@/atelier/Arrow";
import { Contact } from "@/atelier/Contact";
import { ALL_PROJECTS, PORTFOLIO } from "@/portal/work";
import { STORIES } from "../stories";
import { WorkPin } from "../WorkPin";
import { ProjectPreview, StoryIndex } from "./Reader";
import { ShiftStory } from "./ShiftStory";
import "../../atelier.css";
import "./case.css";

export function generateStaticParams() {
  return ALL_PROJECTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = ALL_PROJECTS.find((x) => x.slug === slug);
  if (!p) return { title: "Work, Build Different" };
  const title = slug === "monfa"
    ? "Monfa Developments | Liverpool construction web design | Build Different"
    : `${p.name}, Build Different`;
  const description = STORIES[p.slug].intro;
  return {
    title,
    ...(slug === "monfa" && {
      twitter: { card: "summary_large_image" as const, title, description, images: ["/monfa/share.jpg"] },
    }),
    ...(p.archived && { robots: { index: false } }),
    description,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: shareCard(title, `/work/${p.slug}/`, description, {
      url: p.site,
      width: 1440,
      height: 900,
      alt: p.alt,
    }),
  };
}

function Name({ name }: { name: string }) {
  const last = name.lastIndexOf(" ");
  if (last < 0) return name;
  return (
    <>
      {name.slice(0, last)} <i>{name.slice(last + 1)}</i>
    </>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = ALL_PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const story = STORIES[p.slug];
  const next = PORTFOLIO[(PORTFOLIO.indexOf(p) + 1) % PORTFOLIO.length];
  return (
    <div
      className="atelier case"
      id="top"
      style={{ "--mount": story.colour } as CSSProperties}
    >
      <a className="skip-link" href="#story">
        Skip to the story
      </a>
      <TopBar />
      <main>
        <article>
          {slug === "monfa" && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebPage",
                url: SITE_URL + "/work/monfa/",
                name: p.name + " website concept",
                description: story.intro,
                image: SITE_URL + p.site,
                inLanguage: "en-GB",
                isPartOf: { "@id": SITE_URL + "/#website" },
                author: { "@id": SITE_URL + "/#business" },
                breadcrumb: {
                  "@type": "BreadcrumbList",
                  itemListElement: ["Home", "Work", p.name].map((name, i) => ({
                    "@type": "ListItem", position: i + 1, name,
                    item: SITE_URL + ["/", "/work/", "/work/monfa/"][i],
                  })),
                },
              }).replace(/</g, "\\u003c"),
            }} />
          )}
          <header className="caseHead">
            <div className="caseMeta">
              <Link href="/work/" prefetch={false}>
                <Arrow angle={180} /> All work
              </Link>
              <span>{p.kind}</span>
            </div>
            <div className="caseLead">
              <h1 className={p.name.length > 18 ? "longTitle" : undefined}>
                <Name name={p.name} />
              </h1>
              <div>
                <p>{story.intro}</p>
                {p.url ? (
                  <a
                    className="visit"
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.previewLabel ?? (slug === "offbeat" ? "Play Offbeat" : "Visit live site")} <Arrow />
                  </a>
                ) : (
                  <small>{p.previewLabel}</small>
                )}
              </div>
            </div>
          </header>
          {slug === "villa-sera" ? (
            <figure className="villaFilm">
              <video
                controls
                muted
                playsInline
                preload="metadata"
                width={1600}
                height={900}
                poster="/villa-sera/poster.webp"
                src="/villa-sera/before-after.mp4"
                aria-label="Villa Sera before and after, from construction to the lake"
                aria-describedby="villa-caption"
              />
              <figcaption id="villa-caption">
                <span>3D model on the left, finished film on the right. 21 seconds, silent.</span>
                <a href="/villa-sera/media/forward60.mp4" target="_blank" rel="noreferrer">
                  Watch the finished film at 60 fps <Arrow />
                </a>
              </figcaption>
            </figure>
          ) : slug === "ucl" ? (
            <ShiftStory poster={p.site} alt={p.alt} />
          ) : (
            <ProjectPreview name={p.name} site={p.site} alt={p.alt} mobile={p.image} app={false} />
          )}
          <div className="reading" id="story">
            <StoryIndex headings={story.sections.map((s) => s.h)} />
            <div className="chapters">
              {story.sections.map((section, idx) => (
                <section key={section.h} id={`chapter-${idx + 1}`}>
                  <h2>{section.h}</h2>
                  {section.ps.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                  {slug === "offbeat" && idx === 2 && (
                    <figure className="beatPreview">
                      <figcaption>Acid test · 124 BPM</figcaption>
                      <audio controls preload="none" src="/offbeat/acid-test.mp3"
                        aria-label="Four Offbeat bass sounds over the same drum pattern" />
                      <Link className="visit" href="/blog/offbeat/" prefetch={false}>
                        On the blog · How we made Offbeat squelch <Arrow />
                      </Link>
                    </figure>
                  )}
                </section>
              ))}
              {p.url && (
                <a
                  className="visit"
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {p.previewLabel ?? (slug === "offbeat" ? "Play " : "Visit ") + p.name} <Arrow />
                </a>
              )}
            </div>
          </div>
          {p.capture && (
            <section className="caseScreens" id="screens" aria-label="App and back office screenshots">
              <ProjectPreview
                name={p.name}
                site={p.capture.src}
                alt={p.capture.alt}
                mobile={p.image}
                app={slug === "ucl"}
              />
            </section>
          )}
        </article>
        <Link prefetch={false} className="another" href={`/work/${next.slug}/`}>
          <div>
            <span>
              Next project <Arrow angle={0} />
            </span>
            <h2>
              <Name name={next.name} />
            </h2>
          </div>
          <div className="nextImage">
            <Image
              src={next.site}
              alt=""
              width={1440}
              height={900}
              loading="lazy"
            />
          </div>
        </Link>
        <WorkPin />
      </main>
      <Contact />
    </div>
  );
}
