"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { Button } from "@/app/components/ui/button";
import { Skeleton } from "@/app/components/ui/skeleton";

type Rating = {
  rate: number;
  count: number;
};

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: Rating;
};

const categoryColors: Record<string, string> = {
  "men's clothing": "bg-blue-50 text-blue-700",
  "women's clothing": "bg-pink-50 text-pink-700",
  jewelery: "bg-amber-50 text-amber-700",
  electronics: "bg-indigo-50 text-indigo-700",
};

export default function ProductDetails() {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id");

    const fetchProduct = async () => {
      if (!productId) {
        setIsLoading(false);
        return;
      }

      const response = await fetch(
        `https://fakestoreapi.com/products/${productId}`
      );
      const data: Product = await response.json();
      setProduct(data);
      setIsLoading(false);
    };

    fetchProduct();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-10 w-32 mb-8" />
          <div className="grid md:grid-cols-2 gap-12">
            <Skeleton className="aspect-square rounded-3xl" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">
            Product not found
          </h2>
          <Link href="/Products">
            <Button variant="outline">Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const categoryColor =
    categoryColors[product.category] || "bg-slate-50 text-slate-700";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/Products">
          <Button
            variant="ghost"
            className="mb-8 -ml-2 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-100 flex items-center justify-center"
          >
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[400px] object-contain"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <span
                className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium capitalize ${categoryColor}`}
              >
                {product.category}
              </span>
            </div>

            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 leading-tight">
              {product.title}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating.rate)
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-600">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
                Description
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}