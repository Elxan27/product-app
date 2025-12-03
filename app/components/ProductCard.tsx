import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description?: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const categoryColors: Record<string, string> = {
    "men's clothing": "bg-blue-50 text-blue-700",
    "women's clothing": "bg-pink-50 text-pink-700",
    "jewelery": "bg-amber-50 text-amber-700",
    "electronics": "bg-indigo-50 text-indigo-700"
  };

  const categoryColor = categoryColors[product.category] || "bg-slate-50 text-slate-700";

  return (
    <Link href={`/ProductDetails?id=${product.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="group h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
      >
        <div className="aspect-square p-6 bg-gradient-to-br from-slate-50 to-white flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="p-5 space-y-3">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${categoryColor}`}>
            {product.category}
          </span>

          <h3 className="font-semibold text-slate-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h3>

          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
