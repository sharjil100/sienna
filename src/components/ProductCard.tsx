import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const [primary, hover] = product.images;
  return (
    <Link href={`/product/${product.handle}`} className="pc-card">
      <div className="pc-img">
        <Image
          className="pc-img-base"
          src={primary.src}
          alt={primary.alt}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
        />
        {hover ? (
          <Image
            className="pc-img-hover"
            src={hover.src}
            alt={hover.alt}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
          />
        ) : null}
      </div>
      <div className="pc-info">
        <h3 className="pc-name">{product.title}</h3>
        <div className="pc-meta">
          <span className="pc-material">{product.material}</span>
          <span className="pc-price">£{product.price.toFixed(0)}</span>
        </div>
      </div>
    </Link>
  );
}
