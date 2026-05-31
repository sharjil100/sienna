"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getProductByHandle } from "@/lib/products";

const COVETED_HANDLES = [
  "boston-black-cavalry-calf",
  "lingfield-darkbrown-calf",
  "connaught-black-calf",
  "pembroke-darkbrown-scotch-grain",
];

export default function Home() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const philRef = useRef<HTMLParagraphElement>(null);

  const coveted = COVETED_HANDLES.map((h) => getProductByHandle(h)).filter(
    (p): p is NonNullable<ReturnType<typeof getProductByHandle>> => Boolean(p)
  );

  useEffect(() => {
    let cancelled = false;
    const cleanups: Array<() => void> = [];

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      // ===== LOADER =====
      const loader = loaderRef.current;
      const percent = percentRef.current;
      let p = 0;
      const pInt = setInterval(() => {
        p += Math.floor(Math.random() * 7) + 2;
        if (p >= 100) {
          p = 100;
          clearInterval(pInt);
        }
        if (percent) percent.textContent = String(p).padStart(2, "0");
      }, 80);
      cleanups.push(() => clearInterval(pInt));

      // ===== PHILOSOPHY split text =====
      const philText = philRef.current;
      if (philText) {
        const html = philText.innerHTML;
        const words = html.split(" ");
        philText.innerHTML = words
          .map((w) => {
            if (w.includes("<em>")) {
              return w
                .replace("<em>", '<span class="philosophy-word"><em><span>')
                .replace("</em>", "</span></em></span>");
            }
            return `<span class="philosophy-word"><span>${w}</span></span>`;
          })
          .join(" ");
      }

      const runIntro = () => {
        gsap.fromTo(
          ".loader-text span",
          { y: "120%", opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.08,
            ease: "power4.out",
            delay: 0.2,
          }
        );
        gsap.to(".loader-text span", {
          y: "-120%",
          opacity: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.in",
          delay: 2.4,
        });
        gsap.to(loader, {
          yPercent: -100,
          duration: 1.2,
          ease: "expo.inOut",
          delay: 3,
          onComplete: () => {
            if (loader) loader.style.display = "none";
          },
        });

        gsap.set(".hero-headline .line > span", { yPercent: 110 });
        const heroTl = gsap.timeline({ delay: 3.4 });
        heroTl
          .from(".top-bar", { y: -40, opacity: 0, duration: 0.9, ease: "power3.out" }, 0)
          .from("nav", { y: -30, opacity: 0, duration: 1, ease: "power3.out" }, 0.1)
          .to(
            ".hero-headline .line > span",
            { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" },
            0.3
          )
          .from(".hero-sub", { y: 20, opacity: 0, duration: 1, ease: "power3.out" }, 1.0)
          .from(".hero-cta", { y: 20, opacity: 0, duration: 1, ease: "power3.out" }, 1.15)
          .from(".hero-bg", { scale: 1.12, opacity: 0, duration: 1.8, ease: "expo.out" }, 0)
          .from(".hero-overlay", { opacity: 0, duration: 1.4, ease: "power2.out" }, 0.2)
          .from(
            ".hero-meta-row > div",
            { y: 20, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
            1.3
          );

        gsap.to("#heroBg", {
          yPercent: 15,
          scale: 1.06,
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      };

      if (document.readyState === "complete") {
        runIntro();
      } else {
        window.addEventListener("load", runIntro, { once: true });
        cleanups.push(() => window.removeEventListener("load", runIntro));
      }

      gsap.from(".provenance-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".provenance", start: "top 75%" },
      });
      gsap.from(".provenance-marks span", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".provenance-marks", start: "top 80%" },
      });
      gsap.from(".gateway-card", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: ".gateways", start: "top 78%" },
      });

      gsap.to(".philosophy-word > span, .philosophy-word em > span", {
        y: 0,
        duration: 1.2,
        stagger: 0.025,
        ease: "expo.out",
        scrollTrigger: { trigger: ".philosophy", start: "top 65%" },
      });

      gsap.from(".best-sellers-head h2", {
        y: 60,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: ".best-sellers", start: "top 75%" },
      });
      gsap.from(".bs-card", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: ".bs-grid", start: "top 80%" },
      });

      gsap.from(".mto-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".mto-banner", start: "top 75%" },
      });
      gsap.from(".mto-headline", {
        y: 40,
        opacity: 0,
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: ".mto-banner", start: "top 70%" },
      });
      gsap.from(".mto-cta", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".mto-banner", start: "top 70%" },
      });
      gsap.to("#mtoBg", {
        scale: 1.08,
        scrollTrigger: {
          trigger: ".mto-banner",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.from(".craft-title", {
        y: 60,
        opacity: 0,
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: { trigger: ".craft", start: "top 65%" },
      });
      gsap.from(".craft-body", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: { trigger: ".craft", start: "top 65%" },
      });
      gsap.from(".step", {
        x: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: ".steps", start: "top 70%" },
      });

      gsap.set(".heritage-text .line > span", { y: "110%" });
      gsap.to(".heritage-text .line > span", {
        y: 0,
        duration: 1.4,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: ".heritage", start: "top 60%" },
      });
      gsap.to(".heritage-text", {
        yPercent: -15,
        scrollTrigger: {
          trigger: ".heritage",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.from(".footer-top > div", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: "footer", start: "top 80%" },
      });
    })();

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div className="grain"></div>

      <div className="loader" id="loader" ref={loaderRef}>
        <div className="loader-text">
          <span>S</span>
          <span>I</span>
          <span>E</span>
          <span>N</span>
          <span>N</span>
          <span>A</span>
        </div>
        <div className="loader-percent" id="loaderPercent" ref={percentRef}>
          00
        </div>
        <div className="loader-bar"></div>
      </div>

      <SiteHeader />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" id="heroBg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-left">
          <h1 className="hero-headline">
            <span className="line">
              <span>STEP INTO</span>
            </span>
            <span className="line">
              <span>YOUR</span>
            </span>
            <span className="line">
              <span className="accent">Heirloom</span>
            </span>
          </h1>
          <p className="hero-sub">
            Handcrafted leather · Goodyear welted · Dhaka
          </p>
          <Link href="/shop" className="hero-cta">
            Explore the Collection
            <svg className="hero-cta-arrow" viewBox="0 0 24 24">
              <path
                d="M7 17L17 7M9 7h8v8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="hero-meta-row">
          <div>N° 001 — THE OXFORD</div>
          <div>EST · MMXXVI · DHAKA</div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          <span>
            HANDCRAFTED<span className="marquee-dot"></span>FULL GRAIN
            <span className="marquee-dot"></span>GOODYEAR WELTED
            <span className="marquee-dot"></span>BANGLADESH
            <span className="marquee-dot"></span>SINCE MMXXVI
            <span className="marquee-dot"></span>
          </span>
          <span>
            HANDCRAFTED<span className="marquee-dot"></span>FULL GRAIN
            <span className="marquee-dot"></span>GOODYEAR WELTED
            <span className="marquee-dot"></span>BANGLADESH
            <span className="marquee-dot"></span>SINCE MMXXVI
            <span className="marquee-dot"></span>
          </span>
        </div>
      </div>

      {/* PROVENANCE + GATEWAYS */}
      <section className="provenance">
        <p className="provenance-eyebrow">
          — Sourced from the world&apos;s finest tanneries —
        </p>
        <div className="provenance-marks">
          <span>Tempesti</span>
          <span>Walpier</span>
          <span>Horween</span>
          <span>C.F. Stead</span>
          <span>Bonaudo</span>
          <span>Maryam</span>
          <span>Ilcea</span>
        </div>

        <div className="gateways">
          <Link href="/shop" className="gateway-card">
            <div className="gateway-img gateway-img--collection"></div>
            <div className="gateway-meta">
              <div>
                <div className="gateway-title">The Collection</div>
                <div className="gateway-sub">
                  Oxford · Derby · Monk · Loafer
                </div>
              </div>
              <span className="gateway-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M9 6l6 6-6 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </Link>

          <Link href="/shop/chelsea-boots" className="gateway-card">
            <div className="gateway-img gateway-img--leather"></div>
            <div className="gateway-meta">
              <div>
                <div className="gateway-title">By Leather</div>
                <div className="gateway-sub">Calfskin · Suede · Cordovan</div>
              </div>
              <span className="gateway-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M9 6l6 6-6 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </Link>

          <Link href="/#craft" className="gateway-card">
            <div className="gateway-img gateway-img--atelier"></div>
            <div className="gateway-meta">
              <div>
                <div className="gateway-title">The Atelier</div>
                <div className="gateway-sub">Forty-two hours per pair</div>
              </div>
              <span className="gateway-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M9 6l6 6-6 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="philosophy">
        <div className="philosophy-label">— Our Philosophy</div>
        <p
          className="philosophy-text"
          id="philText"
          ref={philRef}
          dangerouslySetInnerHTML={{
            __html:
              "A shoe should not be worn — it should be <em>inherited</em>. Each pair is a quiet promise between leather, time, and the hands that shape it. We do not make footwear. We make <em>heirlooms</em>.",
          }}
        />
      </section>

      {/* MOST COVETED — real products */}
      <section className="best-sellers">
        <div className="best-sellers-head">
          <h2>
            Most
            <br />
            Coveted
          </h2>
          <Link href="/shop" className="bs-link">
            View the full collection →
          </Link>
        </div>
        <div className="bs-grid">
          {coveted.map((p) => (
            <Link key={p.handle} href={`/product/${p.handle}`} className="bs-card pc-card">
              <div className="pc-img bs-img">
                <Image
                  className="pc-img-base"
                  src={p.images[0].src}
                  alt={p.images[0].alt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
                {p.images[1] ? (
                  <Image
                    className="pc-img-hover"
                    src={p.images[1].src}
                    alt={p.images[1].alt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  />
                ) : null}
              </div>
              <div className="pc-info">
                <h3 className="pc-name">{p.title}</h3>
                <div className="pc-meta">
                  <span className="pc-material">{p.categoryName}</span>
                  <span className="pc-price">£{p.price.toFixed(0)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MADE-TO-ORDER BANNER */}
      <section className="mto-banner">
        <div className="mto-bg" id="mtoBg"></div>
        <div className="mto-overlay"></div>

        <div className="mto-left">
          <p className="mto-eyebrow">
            Choose your leather. Your last. Your stitch. A pair shaped entirely
            around you.
          </p>
        </div>

        <div className="mto-center"></div>

        <div className="mto-right">
          <h2 className="mto-headline">
            Made
            <br />
            <span className="accent">To Order</span>
          </h2>
          <a href="#craft" className="mto-cta">
            Commission a Pair
            <svg viewBox="0 0 24 24">
              <path
                d="M7 17L17 7M9 7h8v8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </section>

      {/* CRAFT */}
      <section className="craft" id="craft">
        <div className="craft-grid">
          <div>
            <div className="craft-label">— The Atelier</div>
            <h2 className="craft-title">
              Forty-two
              <br />
              hours.
              <br />
              <em>One pair.</em>
            </h2>
            <p className="craft-body">
              Every Sienna shoe passes through the hands of seven craftsmen in our
              Dhaka atelier. We refuse to count efficiency in minutes — we count it
              in decades, the years our shoes will outlive the trends they survive.
            </p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-num">I.</div>
              <div className="step-content">
                <h3>Selection</h3>
                <p>Italian full-grain hides, aged six months</p>
              </div>
              <div className="step-time">04 hrs</div>
            </div>
            <div className="step">
              <div className="step-num">II.</div>
              <div className="step-content">
                <h3>Clicking</h3>
                <p>Patterns cut by hand, never by machine</p>
              </div>
              <div className="step-time">06 hrs</div>
            </div>
            <div className="step">
              <div className="step-num">III.</div>
              <div className="step-content">
                <h3>Closing</h3>
                <p>Hand-stitched seams, 8 stitches per inch</p>
              </div>
              <div className="step-time">10 hrs</div>
            </div>
            <div className="step">
              <div className="step-num">IV.</div>
              <div className="step-content">
                <h3>Lasting</h3>
                <p>Shaped over wooden lasts, rested 48 hours</p>
              </div>
              <div className="step-time">14 hrs</div>
            </div>
            <div className="step">
              <div className="step-num">V.</div>
              <div className="step-content">
                <h3>Finishing</h3>
                <p>Hand-burnished, waxed, mirror-polished</p>
              </div>
              <div className="step-time">08 hrs</div>
            </div>
          </div>
        </div>
      </section>

      {/* HERITAGE */}
      <section className="heritage" id="heritage">
        <h2 className="heritage-text" id="heritageText">
          <span className="line">
            <span>Italian </span>
          </span>
          <span className="line">
            <span>
              <em>soul.</em>
            </span>
          </span>
          <span className="line">
            <span>Bangladeshi</span>
          </span>
          <span className="line">
            <span>
              <em>hands.</em>
            </span>
          </span>
        </h2>
        <p className="heritage-sub">— A new chapter in the world of fine footwear</p>
      </section>

      <SiteFooter />
    </>
  );
}
