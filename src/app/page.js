"use client"
import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import ProductGrid from "./components/ProductGrid";
import Loading from "./components/Loading";

export default function Home() {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(12)

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://api.escuelajs.co/api/v1/products/");
      const data = await res.json();

      setProduct(data.slice(0, limit));
      setLoading(false);
    }
    fetchData();
  }, [limit]);

  useEffect(() => {
    const handleScroll = () => {

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
        setLimit((prevLimit) => prevLimit + 12);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  if (loading && product.length === 0) return <Loading />;

  return (
    <ProductGrid>
      {product.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </ProductGrid>
  );
}
