import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { TitlePairing } from "@/components/title-pairing";
import handsCraft from "@/assets/hands-craft.jpg";
import { PhotoCarousel } from "@/components/photo-carousel";
import { portfolioProjects, projectPhotos, type ProjectCategory } from "@/lib/portfolio-data";
import { absoluteUrl, breadcrumbSchema, createSeo, jsonLd } from "@/lib/seo";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    ...createSeo({
      title: "Interior Design Portfolio",
      description:
        "View House of Kalaa's selected hospitality and commercial interiors, including Taj Nashik, Taj Pune, Bafna Jewellers, and corporate office spaces.",
      path: "/portfolio",
      keywords: [
        "interior design portfolio",
        "hospitality interiors India",
        "commercial interiors Nashik",
        "Taj Pune interiors",
        "Bafna Jewellers showroom",
      ],
    }),
    scripts: [
      jsonLd(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ]),
      ),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Interior Design Portfolio",
        url: absoluteUrl("/portfolio"),
        description:
          "Selected hospitality and commercial interior design projects by House of Kalaa.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: portfolioProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: project.name,
              url: absoluteUrl(`/portfolio/${project.slug}`),
              about: project.service,
              genre: project.category,
              description: project.description,
              creator: { "@id": `${absoluteUrl("/")}#organization` },
            },
          })),
        },
      }),
    ],
  }),
  component: PortfolioPage,
});

const filters = ["View All", "Hospitality", "Commercial"] as const;

function PortfolioPage() {
  const [active, setActive] = useState<(typeof filters)[number]>("View All");
  const visibleProjects =
    active === "View All"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === (active as ProjectCategory));

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <section className="mx-auto max-w-[1400px] px-6 pt-16 md:px-10">
        <TitlePairing eyebrow="POSSIBILITIES MADE REAL!" title="This work brought us here." />
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Every project begins with a conversation. Every one ends with a space that is completely,
          specifically, unrepeatable.
        </p>
      </section>

      <section className="mx-auto mt-8 max-w-[1400px] px-6 py-12 md:px-10">
        <div className="flex flex-wrap items-center justify-center gap-8">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`text-[12px] font-semibold tracking-[0.10em] transition-colors ${
                active === filter ? "text-gold" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-14 space-y-16">
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-8"
            >
              <PhotoCarousel
                photos={projectPhotos(project)}
                aspectClassName="aspect-[4/3]"
                label={`${project.name} photos`}
              />
              <div className="flex flex-col justify-end">
                <p className="text-[12px] font-semibold tracking-[0.18em] text-gold">
                  {project.category}
                </p>
                <h3 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
                  <Link
                    to="/portfolio/$projectSlug"
                    params={{ projectSlug: project.slug }}
                    className="hover:text-gold"
                  >
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-2 text-xl text-black">{project.service}</p>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/portfolio/$projectSlug"
                    params={{ projectSlug: project.slug }}
                    className="border border-navy px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-navy hover:bg-navy hover:text-white"
                  >
                    VIEW PROJECT
                  </Link>
                  <Link
                    to="/contact"
                    search={{ project: project.slug }}
                    className="bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white hover:opacity-90"
                  >
                    ENQUIRE ABOUT A SIMILAR SPACE
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/contact"
            className="bg-navy px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white hover:bg-navy/90"
          >
            VISIT OUR FACTORY
          </Link>
        </div>
      </section>

      <section className="overflow-hidden bg-[#78581f] py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-[1300px] items-center gap-10 px-8 md:grid-cols-2 md:px-16">
          <div>
            <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
              35 Years Of
              <br />
              Architectural
              <br />
              Precision
            </h2>
            <Link
              to="/about"
              className="mt-8 inline-block bg-black px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-white transition-colors hover:bg-black/90"
            >
              READ OUR STORY
            </Link>
          </div>
          <div className="relative pb-6 pl-6">
            <img
              src={handsCraft}
              alt="Craftsman at work"
              className="aspect-[16/9] w-full object-cover grayscale"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 z-10 max-w-[250px] bg-background p-5 shadow-2xl">
              <p className="text-[11px] font-medium leading-normal tracking-[0.08em] text-[#1a1a1a]">
                "WE DO NOT BUILD FURNITURE, WE CURATE DOMESTIC LANDSCAPES THROUGH ARCHIVAL FORMS"
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
