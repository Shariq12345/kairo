"use client";

import React from "react";
import Link from "next/link";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, Heart } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Essential Hoodie",
    price: 89.99,
    image: "/essential-hoodie.jpg",
    category: "Hoodies",
  },
  {
    id: 2,
    name: "Vintage Denim",
    price: 129.99,
    image: "/api/placeholder/400/500",
    category: "Jeans",
  },
  {
    id: 3,
    name: "Classic Tee",
    price: 39.99,
    image: "/api/placeholder/400/500",
    category: "T-Shirts",
  },
  {
    id: 4,
    name: "Cargo Pants",
    price: 99.99,
    image: "/api/placeholder/400/500",
    category: "Pants",
  },
  {
    id: 5,
    name: "Bomber Jacket",
    price: 159.99,
    image: "/api/placeholder/400/500",
    category: "Jackets",
  },
  {
    id: 6,
    name: "Oversized Shirt",
    price: 69.99,
    image: "/api/placeholder/400/500",
    category: "Shirts",
  },
  {
    id: 7,
    name: "Track Pants",
    price: 79.99,
    image: "/api/placeholder/400/500",
    category: "Pants",
  },
  {
    id: 8,
    name: "Graphic Hoodie",
    price: 94.99,
    image: "/api/placeholder/400/500",
    category: "Hoodies",
  },
];

const NewArrivals = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              New Arrivals
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 hidden sm:flex"
            asChild
          >
            <Link href="/shop">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group"
            >
              <div className="space-y-3">
                {/* Product Image */}
                <div className="relative aspect-3/4 bg-muted overflow-hidden rounded-sm">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
                      priority={product.id <= 4}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/5 to-primary/10">
                      <span className="text-4xl font-light text-muted-foreground/20">
                        {product.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  {/* Wishlist button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Add to wishlist"
                  >
                    <Heart className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    {product.category}
                  </p>
                  <h3 className="font-medium text-sm sm:text-base leading-tight group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-base sm:text-lg font-semibold">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Button variant="outline" size="sm" className="gap-2" asChild>
            <Link href="/shop">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
