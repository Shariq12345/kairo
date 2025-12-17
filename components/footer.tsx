"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Instagram, Twitter, Facebook, Mail, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="bg-muted/30 border-t border-border">
      {/* Newsletter Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="mb-4">
              <Mail className="w-8 h-8 mx-auto mb-4 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3">
              Stay in the Loop
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg mb-8">
              Get early access to drops, exclusive offers, and style inspiration
            </p>

            {/* Newsletter Form */}
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-6 text-base rounded-full"
              />
              <Button
                type="submit"
                size="lg"
                className="rounded-full px-8 py-6 font-semibold group whitespace-nowrap"
              >
                Subscribe
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>

            <p className="text-xs text-muted-foreground mt-4">
              By subscribing, you agree to our Privacy Policy and consent to
              receive updates
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <h3 className="text-xl font-bold tracking-tight">BRAND</h3>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Thoughtfully designed pieces for everyday expression. Wear the
                moment.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-muted hover:bg-foreground hover:text-background transition-colors flex items-center justify-center"
                >
                  <Instagram className="w-4 h-4" />
                </Link>
                <Link
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-muted hover:bg-foreground hover:text-background transition-colors flex items-center justify-center"
                >
                  <Twitter className="w-4 h-4" />
                </Link>
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-muted hover:bg-foreground hover:text-background transition-colors flex items-center justify-center"
                >
                  <Facebook className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Shop Column */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider">
                Shop
              </h4>
              <ul className="space-y-3">
                {[
                  "New Arrivals",
                  "Essentials",
                  "Outerwear",
                  "Denim",
                  "Accessories",
                  "Sale",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/category/${item.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* About Column */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider">
                About
              </h4>
              <ul className="space-y-3">
                {[
                  "Our Story",
                  "Sustainability",
                  "Careers",
                  "Press",
                  "Contact",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help Column */}
            <div className="space-y-4">
              <h4 className="font-semibold text-sm uppercase tracking-wider">
                Help
              </h4>
              <ul className="space-y-3">
                {[
                  "Shipping",
                  "Returns",
                  "Size Guide",
                  "FAQ",
                  "Track Order",
                  "Support",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              © {new Date().getFullYear()} BRAND. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
