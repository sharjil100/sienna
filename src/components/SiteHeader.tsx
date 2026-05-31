import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

export default function SiteHeader() {
  return (
    <>
      <div className="top-bar">
        <div className="top-bar-track">
          <span>
            Bespoke Fitting<span className="top-bar-plus">+</span>
            Lifetime Resoling<span className="top-bar-plus">+</span>
            Worldwide Atelier Shipping<span className="top-bar-plus">+</span>
            Bespoke Fitting<span className="top-bar-plus">+</span>
            Lifetime Resoling<span className="top-bar-plus">+</span>
            Worldwide Atelier Shipping<span className="top-bar-plus">+</span>
          </span>
          <span aria-hidden="true">
            Bespoke Fitting<span className="top-bar-plus">+</span>
            Lifetime Resoling<span className="top-bar-plus">+</span>
            Worldwide Atelier Shipping<span className="top-bar-plus">+</span>
            Bespoke Fitting<span className="top-bar-plus">+</span>
            Lifetime Resoling<span className="top-bar-plus">+</span>
            Worldwide Atelier Shipping<span className="top-bar-plus">+</span>
          </span>
        </div>
      </div>

      <nav>
        <Link href="/" className="logo">
          SIENNA
        </Link>
        <ul className="nav-links">
          <li className="nav-has-menu">
            <Link href="/shop">Shop</Link>
            <div className="nav-mega">
              <div className="nav-mega-inner">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} href={`/shop/${c.slug}`}>
                    <span className="nav-mega-name">{c.name}</span>
                    <span className="nav-mega-tag">{c.tagline}</span>
                  </Link>
                ))}
              </div>
            </div>
          </li>
          <li>
            <Link href="/#craft">Craft</Link>
          </li>
          <li>
            <Link href="/#heritage">Heritage</Link>
          </li>
          <li>
            <Link href="/#contact">Atelier</Link>
          </li>
        </ul>
        <div className="nav-utils">
          <span className="nav-currency">BDT ৳</span>
          <button aria-label="Search">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
          </button>
          <button aria-label="Account">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
            </svg>
          </button>
          <button aria-label="Bag">
            <svg viewBox="0 0 24 24">
              <path
                d="M6 8h12l-1 12H7L6 8z"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path d="M9 8a3 3 0 016 0" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>
    </>
  );
}
