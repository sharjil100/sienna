import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { CATEGORIES, getProductsByCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop — SIENNA",
  description: "Browse the SIENNA collection by category.",
};

export default function ShopIndex() {
  return (
    <>
      <SiteHeader />
      <main className="shop-page">
        <header className="shop-hero">
          <p className="shop-eyebrow">— The Collection</p>
          <h1 className="shop-title">Shop by silhouette</h1>
          <p className="shop-sub">
            Five enduring forms. Each made by hand, finished in the atelier, and
            built to be resoled rather than replaced.
          </p>
        </header>

        <section className="shop-cats">
          {CATEGORIES.map((c) => {
            const first = getProductsByCategory(c.slug)[0];
            const img = first?.images[0];
            const count = getProductsByCategory(c.slug).length;
            return (
              <Link key={c.slug} href={`/shop/${c.slug}`} className="shop-cat">
                <div className="shop-cat-img">
                  {img ? (
                    <Image
                      src={img.src}
                      alt={c.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  ) : null}
                </div>
                <div className="shop-cat-meta">
                  <div>
                    <h2 className="shop-cat-name">{c.name}</h2>
                    <p className="shop-cat-tag">{c.tagline}</p>
                  </div>
                  <span className="shop-cat-count">{count} styles</span>
                </div>
              </Link>
            );
          })}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
