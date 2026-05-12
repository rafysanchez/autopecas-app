import type { Product } from "../types";
import { ProductCard } from "./ProductCard";

type Props = { products: Product[] };

export const ProductGrid = ({ products }: Props) => (
  <div className="grid product-grid">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);
