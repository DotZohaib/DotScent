"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, Award, Users } from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: Sparkles,
      title: "Craftsmanship",
      description:
        "Every bottle is a masterpiece, crafted with precision and passion.",
    },
    {
      icon: Heart,
      title: "Passion",
      description:
        "Our love for fragrance drives us to create unforgettable scents.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for perfection in every aspect of our creations.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building lasting relationships with our valued customers.",
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-white mb-6">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Where luxury meets artistry in every drop
          </p>
        </motion.div>

        {/* Brand Story */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="glass rounded-3xl p-12">
            <h2 className="text-3xl font-playfair font-bold text-gradient mb-6">
              The DotScent Journey
            </h2>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p className="text-lg">
               DotScent is a luxury fragrance brand that was founded in 2025. We are based in Karachi, Pakistan. CEO of DotScent is Mr. Rizwan Khalil.
              </p>
              <p className="text-lg">
                Each DotScent perfume is more than just a fragrance—it's an
                experience, a memory, a piece of art. We source the finest
                ingredients from around the world, from the jasmine fields of
                Grasse to the oud forests of Southeast Asia, ensuring every
                bottle captures the essence of luxury.
              </p>
              <p className="text-lg">
                Today, DotScent stands as a testament to the power of passion
                and craftsmanship. We continue to push boundaries, creating
                scents that resonate with the modern individual who appreciates
                quality, elegance, and authenticity.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-playfair font-bold text-white text-center mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl p-8 text-center"
              >
                <div className="inline-block p-4 gradient-gold rounded-full mb-6">
                  <value.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="glass rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-6">
            Join Our Journey
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Experience the art of perfumery and discover your signature scent
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => (window.location.href = "/shop")}
            className="px-10 py-5 gradient-gold text-black text-lg font-bold rounded-lg"
          >
            Explore Our Collection
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
