"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Award, Shield, Truck } from "lucide-react";
import { featuredProducts } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import HeroSlider from "@/components/HeroSlider";
import VideoShowcase from "@/components/VideoShowcase";

const HomePage = () => {
  const { addToCart } = useCart();

  const features = [
    {
      icon: Sparkles,
      title: "Premium Quality",
      description:
        "Handcrafted with the finest ingredients from around the world.",
    },
    {
      icon: Award,
      title: "Award Winning",
      description:
        "Recognized globally for exceptional fragrance compositions.",
    },
    {
      icon: Shield,
      title: "Authenticity Guaranteed",
      description: "100% genuine luxury perfumes with quality certification.",
    },
    {
      icon: Truck,
      title: "Free Delivery",
      description: "Complimentary shipping on all orders above Rs100.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Slider Section */}
      <HeroSlider />

      {/* Featured Collection Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4"
            >
              Best Sellers
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 text-lg">
              Our most loved fragrances
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                whileHover={{ y: -15 }}
                className="group relative"
              >
                {/* Decorative Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 via-gold-600/20 to-gold-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                <div className="relative glass-premium rounded-2xl overflow-hidden shadow-2xl hover:shadow-gold-500/20 transition-all duration-500 border border-transparent group-hover:border-gold-500/30">
                  {/* Product Image */}
                  <div className="relative h-80 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
                    <motion.div
                      className="absolute inset-0"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </motion.div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-300" />

                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />

                    {/* Hover Overlay with Button */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <motion.button
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(product)}
                        className="px-6 py-3 gradient-gold-animated text-black font-bold rounded-lg shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 opacity-0 group-hover:opacity-100"
                      >
                        Add to Cart
                      </motion.button>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 glass-premium text-xs uppercase tracking-wider text-gold-500 font-semibold rounded-full border border-gold-500/30">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 bg-gradient-to-b from-gray-900/50 to-black/50">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-playfair font-semibold text-white group-hover:text-gold-500 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {product.volume}
                        </p>
                      </div>
                      <motion.span
                        whileHover={{ scale: 1.1 }}
                        className="text-lg font-bold text-gold-500 ml-2"
                      >
                        Rs{product.price}
                      </motion.span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <motion.svg
                            key={i}
                            whileHover={{ scale: 1.2, rotate: 72 }}
                            className="w-4 h-4 text-gold-500 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </motion.svg>
                        ))}
                      </div>
                      <Link href="/shop">
                        <motion.span
                          whileHover={{ x: 5 }}
                          className="text-sm text-gray-300 hover:text-gold-500 transition-colors cursor-pointer flex items-center font-medium"
                        >
                          View Details <ArrowRight className="w-4 h-4 ml-1" />
                        </motion.span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass border-2 border-gold-500 text-white font-semibold rounded-lg hover:bg-gold-500/10 transition-colors"
              >
                View All Products
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <VideoShowcase />

      {/* Why Choose Us Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4"
            >
              Why Choose DotScent
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 text-lg">
              Excellence in every aspect
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass rounded-xl p-8 text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-block p-4 gradient-gold rounded-full mb-6"
                >
                  <feature.icon className="w-8 h-8 text-black" />
                </motion.div>
                <h3 className="text-xl font-playfair font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-t from-black to-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-6">
            Experience Luxury Today
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Join thousands of satisfied customers who have discovered their
            signature scent
          </p>
          <Link href="/shop">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-5 gradient-gold text-black text-lg font-bold rounded-lg flex items-center space-x-3 mx-auto shadow-2xl hover:shadow-gold-500/50 transition-shadow"
            >
              <span>Start Shopping</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
