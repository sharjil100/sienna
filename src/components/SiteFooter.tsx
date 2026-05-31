import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

export default function SiteFooter() {
  return (
    <footer id="contact">
      <div className="footer-top">
        <div>
          <div className="footer-brand">SIENNA</div>
          <p className="footer-tagline">
            Crafted in Dhaka. Worn for generations. A quiet rebellion against the
            disposable.
          </p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Discover</h4>
          <ul>
            <li>
              <Link href="/#craft">Craft</Link>
            </li>
            <li>
              <Link href="/#heritage">Heritage</Link>
            </li>
            <li>
              <a href="#">Care guide</a>
            </li>
            <li>
              <a href="#">Journal</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Connect</h4>
          <ul>
            <li>
              <a href="#">Instagram</a>
            </li>
            <li>
              <a href="#">Newsletter</a>
            </li>
            <li>
              <a href="#">atelier@sienna.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© MMXXVI SIENNA · Dhaka, Bangladesh</div>
        <div>Made for those who wait</div>
      </div>
    </footer>
  );
}
