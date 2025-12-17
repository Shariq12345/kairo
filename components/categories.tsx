"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    id: 1,
    name: "Essentials",
    description: "Timeless basics",
    image: "/api/placeholder/400/500",
    href: "/category/essentials",
  },
  {
    id: 2,
    name: "Outerwear",
    description: "Layers for any season",
    image: "/api/placeholder/400/500",
    href: "/category/outerwear",
  },
  {
    id: 3,
    name: "Denim",
    description: "Premium denim pieces",
    image: "/api/placeholder/400/500",
    href: "/category/denim",
  },
  {
    id: 4,
    name: "Accessories",
    description: "Complete your look",
    image: "/api/placeholder/400/500",
    href: "/category/accessories",
  },
];

const Categories = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            Shop by Category
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl">
            Discover curated collections for every style
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                href={category.href}
                className="group block relative overflow-hidden rounded-lg bg-background"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                  <h3 className="text-xl sm:text-2xl font-semibold mb-1 tracking-tight">
                    {category.name}
                  </h3>
                  <p className="text-sm text-white/80 mb-3">
                    {category.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-lg transition-colors duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
