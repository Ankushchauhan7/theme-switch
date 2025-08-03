import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";

type Product = { id: number; title: string; price: number; image: string };

const CardList: React.FC = () => {
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(r => r.json())
      .then(setProducts);
  }, []);

  if (!products || products.length === 0) {
    return <Skeleton count={6} height={180} className="mb-4" />;
  }

  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3 mt-4">
      {products?.slice(0,6).map(p => (
        <div key={p.id} className="bg-white shadow rounded-md p-4 flex flex-col items-center
                                   transition hover:-translate-y-1 hover:shadow-lg">
          <img src={p.image} alt={p.title} className="w-24 h-24 object-contain mb-2"/>
          <h3 className="font-semibold mb-1">{p.title}</h3>
          <p className="font-bold text-blue-700">${p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default CardList;
