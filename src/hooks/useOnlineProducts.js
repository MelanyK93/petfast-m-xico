import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function useOnlineProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let alive = true;
    base44.entities.ProductoOnline
      .filter({}, { limit: 50 })
      .then((page) => {
        if (alive) setProducts(page.items);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return products;
}

export function findOnlineProduct(products, productId) {
  const id = String(productId || "").toLowerCase();
  return products.find((p) => String(p.producto || "").toLowerCase().includes(id));
}