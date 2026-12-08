import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PhotoCarousel } from "@/components/photo-carousel";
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

const productPhotos = products.map((product) => ({ src: product.image, alt: product.name }));

function ProductsPage() {
  const [selected, setSelected] = useState(0);
  const current = products[selected] ?? products[0];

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

      <section className="py-12 md:py-16" aria-label="Product collection">
        <p className="mx-auto max-w-[1400px] px-6 text-center text-[12px] font-semibold tracking-[0.18em] text-gold md:px-10">
          THE COLLECTION
        </p>
        {/* One square frame; the product photos slide through it (autoplay, arrows, swipe, dots). */}
        <div className="mx-auto mt-8 w-full max-w-[560px] px-6 md:px-10 lg:max-w-[620px]">
          <PhotoCarousel
            photos={productPhotos}
            aspectClassName="aspect-square"
            label="Product collection"
            autoplayMs={4000}
            onSelectedChange={setSelected}
          />
          <div className="mt-6 flex flex-col items-center gap-4 text-center">
            <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
              {current.name}
            </h2>
            <Link
              to="/contact"
              search={{ product: current.name }}
              className="bg-navy px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-white hover:bg-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              ENQUIRE ABOUT THIS PIECE
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
