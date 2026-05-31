import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProductGallery from "@/components/ProductGallery";
import SizeSelector from "@/components/SizeSelector";
import ProductCard from "@/components/ProductCard";
import {
  PRODUCTS,
  getProductByHandle,
  getProductsByCategory,
} from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const p = getProductByHandle(handle);
  if (!p) return { title: "Not found — SIENNA" };
  return {
    title: `${p.title} — SIENNA`,
    description: p.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const related = getProductsByCategory(product.category)
    .filter((p) => p.handle !== product.handle)
    .slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main className="pdp">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop/${product.category}`}>{product.categoryName}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.title}</span>
        </nav>

        <div className="pdp-grid">
          <ProductGallery images={product.images} />

          <div className="pdp-info">
            <p className="pdp-cat">{product.categoryName}</p>
            <h1 className="pdp-title">{product.title}</h1>
            <p className="pdp-price">£{product.price.toFixed(0)}</p>

            <p className="pdp-desc">{product.description}</p>

            <ul className="pdp-specs">
              {product.colorGroup && (
                <li>
                  <span>Colour</span>
                  <span>{product.colorGroup}</span>
                </li>
              )}
              {product.material && (
                <li>
                  <span>Material</span>
                  <span>{product.material}</span>
                </li>
              )}
              <li>
                <span>Construction</span>
                <span>Goodyear welted</span>
              </li>
              <li>
                <span>Made in</span>
                <span>Dhaka</span>
              </li>
            </ul>

            <SizeSelector sizes={product.sizes} />
          </div>
        </div>

        {related.length > 0 && (
          <section className="pdp-related">
            <div className="pdp-related-head">
              <h2>More {product.categoryName.toLowerCase()}</h2>
              <Link href={`/shop/${product.category}`}>
                View all {product.categoryName.toLowerCase()} →
              </Link>
            </div>
            <div className="pc-grid">
              {related.map((p) => (
                <ProductCard key={p.handle} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
