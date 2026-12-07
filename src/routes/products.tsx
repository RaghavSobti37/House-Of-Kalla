import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import productsHero from "@/assets/products-hero.jpg";
import productSofa from "@/assets/product-sofa.jpg";
import productDining from "@/assets/product-dining.jpg";
import productDiningChair from "@/assets/product-dining-chair.jpg";
import productSideTable from "@/assets/product-side-table.jpg";
import productConsole from "@/assets/product-console.jpg";
import productCoffeeTable from "@/assets/product-coffee-table.jpg";
import productBed from "@/assets/product-bed.jpg";
import productTvUnit from "@/assets/product-tv-unit.jpg";
import { absoluteUrl, breadcrumbSchema, createSeo, jsonLd } from "@/lib/seo";

const products = [
  { name: "Sofas & Corner", image: productSofa },
  { name: "Dining Table", image: productDining },
  { name: "Dining Chair", image: productDiningChair },
  { name: "Side Table", image: productSideTable },
  { name: "Console", image: productConsole },
  { name: "Coffee Table", image: productCoffeeTable },
  { name: "Bed", image: productBed },
  { name: "TV Unit", image: productTvUnit },
];

export const Route = createFileRoute("/products")({
  head: () => ({
    ...createSeo({
      title: "Luxury Furniture and Bespoke Products",
      description:
        "Explore House of Kalaa's curated furniture categories, including sofas, dining tables, chairs, side tables, consoles, beds, TV units, and custom pieces.",
      path: "/products",
      keywords: [
        "luxury furniture Nashik",
        "bespoke furniture India",
        "custom sofa",
        "designer dining table",
        "premium TV unit",
      ],
    }),
    scripts: [
      jsonLd(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]),
      ),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Luxury Furniture and Bespoke Products",
        url: absoluteUrl("/products"),
        description:
          "Curated furniture categories by House of Kalaa, from sofas and dining tables to custom storage and beds.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Product",
              name: product.name,
              category: "Luxury furniture",
              brand: { "@id": `${absoluteUrl("/")}#organization` },
              url: absoluteUrl(`/contact?product=${encodeURIComponent(product.name)}`),
            },
          })),
        },
      }),
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <section className="relative">
        <img
          src={productsHero}
          alt="Curated furniture collection"
          className="h-[52vh] min-h-[380px] w-full object-cover"
          width={1920}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-12 md:px-10">
            <h1 className="max-w-2xl text-3xl font-light leading-tight tracking-tight text-white md:text-5xl ">
              EVERY PIECE HERE,
              <br />
              <span className="font-extrabold italic">HAS BEEN CHOSEN.</span>
            </h1>
            <p className="mt-3 max-w-xl text-lg text-white/85">
              A curated collection of contemporary masterworks. Every object is a dialogue between
              raw material and human precision.
            </p>
            <Link
              to="/contact"
              className="mt-6 w-fit bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white hover:opacity-90"
            >
              INQUIRE LEAD TIME
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12" aria-label="Product collection">
        <p className="mx-auto max-w-[1400px] px-6 text-center text-[12px] font-semibold tracking-[0.18em] text-gold md:px-10">
          TAP A PIECE TO ENQUIRE
        </p>
        {/* Continuous auto-scrolling strip: list is rendered twice and translated -50% in a loop.
            Pauses on hover/focus; respects prefers-reduced-motion (falls back to manual scroll). */}
        <div className="product-marquee-viewport mt-8 overflow-hidden">
          <div className="product-marquee flex w-max">
            {[...products, ...products].map((product, index) => (
              <ProductCard
                key={`${product.name}-${index}`}
                {...product}
                duplicate={index >= products.length}
              />
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function ProductCard({
  name,
  image,
  duplicate,
}: {
  name: string;
  image: string;
  duplicate: boolean;
}) {
  return (
    <article
      className="w-[78vw] shrink-0 px-3 sm:w-[46vw] md:w-[34vw] lg:w-[26vw]"
      aria-hidden={duplicate || undefined}
    >
      <Link
        to="/contact"
        search={{ product: name }}
        tabIndex={duplicate ? -1 : undefined}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40"
      >
        <div className="relative aspect-square overflow-hidden">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
            width={1600}
            height={1600}
            loading="lazy"
            draggable={false}
          />
        </div>
        <h3 className="mt-5 text-center text-sm font-semibold uppercase tracking-[0.22em] text-foreground underline underline-offset-8 decoration-foreground/70">
          {name}
        </h3>
      </Link>
    </article>
  );
}
