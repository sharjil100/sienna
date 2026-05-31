import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProductCard from "@/components/ProductCard";
import {
  CATEGORIES,
  getProductsByCategory,
  type CategorySlug,
} from "@/lib/products";

const CAT_SLUGS = CATEGORIES.map((c) => c.slug);

function isCategorySlug(value: string): value is CategorySlug {
  return (CAT_SLUGS as string[]).includes(value);
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return { title: "Not found — SIENNA" };
  return {
    title: `${cat.name} — SIENNA`,
    description: `${cat.name}: ${cat.tagline}. Handcrafted in Dhaka.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isCategorySlug(category)) notFound();

  const cat = CATEGORIES.find((c) => c.slug === category)!;
  const products = getProductsByCategory(category);

  return (
    <>
      <SiteHeader />
      <main className="cat-page">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{cat.name}</span>
        </nav>

        <header className="cat-head">
          <div>
            <p className="cat-eyebrow">— {cat.tagline}</p>
            <h1 className="cat-title">{cat.name}</h1>
          </div>
          <div className="cat-count">
            {products.length} {products.length === 1 ? "style" : "styles"}
          </div>
        </header>

        <section className="pc-grid">
          {products.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </section>

        <section className="cat-other">
          <h2 className="cat-other-title">Other silhouettes</h2>
          <div className="cat-other-list">
            {CATEGORIES.filter((c) => c.slug !== category).map((c) => (
              <Link key={c.slug} href={`/shop/${c.slug}`} className="cat-pill">
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
