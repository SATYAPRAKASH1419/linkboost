import Image from "next/image";
import { STRINGS } from "@/constants/strings";
import { Container, PageHero, SectionHeading } from "./LandingPrimitives";

export function AboutView() {
  return (
    <>
      <PageHero {...STRINGS.about.hero} />
      <AboutGallery />
      <AboutStory />
      <AboutFacts />
      <AboutValues />
      <AboutRoadmap />
    </>
  );
}

function AboutGallery() {
  return (
    <Container>
      <ul className="grid animate-rise grid-cols-1 gap-4 [animation-delay:300ms] sm:grid-cols-3 sm:gap-5">
        {STRINGS.about.gallery.map((image, index) => (
          <li
            key={image.src}
            className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[3/4] ${index === 1 ? "sm:translate-y-10" : ""}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 font-mono text-xs font-medium text-ink backdrop-blur">
              {image.label}
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}

function AboutStory() {
  const { eyebrow, title, paragraphs } = STRINGS.about.story;

  return (
    <section className="py-20 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="space-y-6 text-lg leading-relaxed text-text-secondary sm:text-xl sm:leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="reveal">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutFacts() {
  return (
    <section
      aria-label="CrowdUp in numbers"
      className="selection-inverse bg-wine py-16 sm:py-20"
    >
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {STRINGS.about.facts.map((fact) => (
            <div
              key={fact.label}
              className="reveal flex flex-col-reverse gap-2 border-l border-white/15 pl-5 sm:pl-6"
            >
              <dt className="text-blush/80">{fact.label}</dt>
              <dd className="font-display text-[clamp(2.75rem,4vw,3.75rem)] font-extrabold tracking-[-0.035em] text-white">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function AboutValues() {
  const { eyebrow, title, items } = STRINGS.about.values;

  return (
    <section className="bg-surface-panel py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />

        <ol className="mt-14 grid gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <li
              key={item.title}
              className="reveal group fill-hover rounded-[1.75rem] bg-white p-7 ring-1 ring-border-subtle transition-[transform,box-shadow] duration-500 ease-out-quart [--fill:var(--color-blush)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(24,24,27,0.35)] sm:p-9"
            >
              <span className="font-mono text-xs text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-text-secondary">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function AboutRoadmap() {
  const { eyebrow, title, stages } = STRINGS.about.roadmap;

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {stages.map((stage, index) => {
            const isCurrent = index === 0;

            return (
              <li
                key={stage.stage}
                className={`reveal flex flex-col rounded-[1.75rem] p-7 sm:p-8 ${isCurrent ? "selection-inverse bg-ink text-white" : "bg-surface-panel text-ink"}`}
              >
                <span
                  className={`self-start rounded-full px-3.5 py-1.5 font-mono text-xs font-medium ${isCurrent ? "bg-brand text-white" : "bg-white text-text-secondary"}`}
                >
                  {stage.stage}
                </span>
                <h3 className="mt-8 font-display text-2xl font-bold tracking-tight">
                  {stage.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className={`flex items-center gap-3 ${isCurrent ? "text-white/80" : "text-text-secondary"}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${isCurrent ? "bg-brand" : "bg-text-subtle"}`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
