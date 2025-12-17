"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Truck,
  RefreshCw,
  Shield,
  Minus,
  Plus,
} from "lucide-react";

/* Mock product data */
const productData = {
  id: 1,
  name: "Essential Oversized Hoodie",
  price: 89.99,
  originalPrice: 129.99,
  category: "Hoodies",
  description:
    "Crafted from a premium cotton blend for everyday comfort. Designed with a relaxed oversized fit and heavyweight fabric for durability without compromising breathability.",
  images: [
    "/essential-hoodie.jpg",
    "/essential-hoodie.jpg",
    "/essential-hoodie.jpg",
    "/essential-hoodie.jpg",
  ],
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  colors: [
    { name: "Black", value: "#000000" },
    { name: "White", value: "#FFFFFF" },
    { name: "Beige", value: "#D4C5B9" },
    { name: "Olive", value: "#808000" },
  ],
  inStock: true,
  features: [
    "Premium heavyweight cotton blend",
    "Oversized relaxed fit",
    "Ribbed cuffs and hem",
    "Kangaroo pocket",
    "Pre-shrunk fabric",
  ],
};

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (type: "increase" | "decrease") => {
    setQuantity((prev) =>
      type === "increase" ? prev + 1 : Math.max(1, prev - 1)
    );
  };

  return (
    <div className="min-h-screen">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
        </Button>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-muted overflow-hidden">
              <Image
                src={productData.images[selectedImage]}
                alt={productData.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {productData.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-[3/4] overflow-hidden border ${
                    selectedImage === idx
                      ? "border-primary"
                      : "border-muted-foreground/30"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{productData.category}</Badge>
              {productData.inStock && (
                <span className="text-sm text-green-600">In stock</span>
              )}
            </div>

            <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight">
              {productData.name}
            </h1>

            <div className="flex items-center gap-3">
              <p className="text-3xl font-semibold">${productData.price}</p>
              <p className="text-xl line-through text-muted-foreground">
                ${productData.originalPrice}
              </p>
            </div>

            <Separator />

            <p className="text-muted-foreground leading-relaxed">
              {productData.description}
            </p>

            {/* Color */}
            <div>
              <p className="text-sm font-medium mb-2">
                Color: {productData.colors[selectedColor].name}
              </p>
              <div className="flex gap-3">
                {productData.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(idx)}
                    className={`w-9 h-9 rounded-full border-2 ${
                      selectedColor === idx
                        ? "border-primary scale-110"
                        : "border-muted-foreground/30"
                    }`}
                    style={{ backgroundColor: color.value }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <p className="text-sm font-medium mb-2">
                Size {selectedSize && `– ${selectedSize}`}
              </p>
              <div className="grid grid-cols-6 gap-2">
                {productData.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 text-sm border ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground/30"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-sm font-medium mb-2">Quantity</p>
              <div className="flex items-center border w-max">
                <button
                  onClick={() => handleQuantityChange("decrease")}
                  className="p-3"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange("increase")}
                  className="p-3"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Button
                size="lg"
                // variant={"default"}
                className="flex-1"
                disabled={!selectedSize}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            <Separator />

            {/* Features */}
            <ul className="space-y-2">
              {productData.features.map((f, i) => (
                <li
                  key={i}
                  className="text-sm text-muted-foreground flex gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                  {f}
                </li>
              ))}
            </ul>

            <Separator />

            {/* Shipping */}
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <Truck className="w-5 h-5" />
                Free shipping on orders over $100
              </div>
              <div className="flex gap-3">
                <RefreshCw className="w-5 h-5" />
                30-day easy returns
              </div>
              <div className="flex gap-3">
                <Shield className="w-5 h-5" />
                Secure payments
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
