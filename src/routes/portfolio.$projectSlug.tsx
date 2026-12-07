import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { TitlePairing } from "@/components/title-pairing";
import { PhotoCarousel } from "@/components/photo-carousel";
import { portfolioProjects, projectPhotos } from "@/lib/portfolio-data";
import { absoluteUrl, breadcrumbSchema, createSeo, jsonLd } from "@/lib/seo";

export const Route = createFileRoute("/portfolio/$projectSlug")({
  loader: ({ params }) => {
    const project = portfolioProjects.find((item) => item.slug === params.projectSlug);
    if (!project) {
      throw notFound();
    }
    return project;
  },
  head: ({ loaderData: project }) => {
    const seo = createSeo({
      title: `${project.name} Interior Design Project`,
      description: `${project.description} Explore ${project.name}, a ${project.category.toLowerCase()} project by House of Kalaa.`,
      path: `/portfolio/${project.slug}`,
      type: "article",
      keywords: [
        `${project.name} interiors`,
        project.service,
        `${project.category.toLowerCase()} interior design`,
        "House of Kalaa portfolio",
      ],
    });

    return {
      ...seo,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: project.name, path: `/portfolio/${project.slug}` },
          ]),
        ),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          url: absoluteUrl(`/portfolio/${project.slug}`),
          description: project.description,
          about: project.service,
          genre: project.category,
          creator: { "@id": `${absoluteUrl("/")}#organization` },
          dateModified: "2026-09-11",
        }),
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const related = portfolioProjects.filter(
    (item) => item.category === project.category && item.slug !== project.slug,
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      <section>
        <img
          src={project.image}
          alt={project.name}
          className="h-[64vh] min-h-[430px] w-full object-cover"
        />
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-14 md:px-10">
        <div className="flex flex-col items-start">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold">
            {project.category}
          </p>
          <TitlePairing
            className="mt-3 w-full"
            eyebrow={project.name}
            title={project.service}
            eyebrowAs="h1"
            titleAs="p"
            eyebrowClassName="uppercase"
          />
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-black">{project.description}</p>
          <Link
            to="/contact"
            search={{ project: project.slug }}
            className="mt-8 bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white hover:opacity-90"
          >
            ENQUIRE ABOUT A SIMILAR SPACE
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-16 md:px-10">
        <PhotoCarousel
          photos={projectPhotos(project)}
          aspectClassName="aspect-[4/3] md:aspect-[16/9]"
          label={`${project.name} photos`}
        />
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="text-[12px] font-semibold tracking-[0.18em] text-gold">
            VIEW MORE LIKE THIS
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {(related.length
              ? related
              : portfolioProjects.filter((item) => item.slug !== project.slug)
            )
              .slice(0, 2)
              .map((item) => (
                <Link
                  key={item.slug}
                  to="/portfolio/$projectSlug"
                  params={{ projectSlug: item.slug }}
                  className="group grid gap-4 md:grid-cols-[160px_1fr] md:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[4/3] w-full object-cover opacity-85 transition group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{item.name}</h2>
                    <p className="mt-1 text-sm text-gold">{item.service}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
