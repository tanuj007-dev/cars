import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

// Helper component for the counting effect
const AnimatedNumber = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  
  // Logic to handle strings like "₹12L+" or "30%"
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
  const prefix = value.match(/^[^0-9]*/)[0]; 
  const suffix = value.match(/[a-zA-Z+%]*$/)[0]; 

  const spring = useSpring(0, { stiffness: 45, damping: 25 });
  const displayValue = useTransform(spring, (current) => 
    `${prefix}${Math.floor(current)}${suffix}`
  );

  useEffect(() => {
    if (inView) spring.set(numericValue);
  }, [inView, spring, numericValue]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const ResultsSection = () => {
  const stats = [
    { value: "₹2,000 Cr+", label: "Loans Processed" },
    { value: "350+", label: "Dealerships Live" },
    { value: "30+", label: "Lending Partners" },
    { value: "3 hrs", label: "Avg. Approval TAT" },
    { value: "85%", label: "Approval Success Rate" },
    { value: "100%", label: "Dealer Retention" },

  ];

  return (
    <section className="bg-white py-24 px-6 md:px-16 overflow-hidden relative">
      {/* Subtle Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#26B29A]/5 skew-x-12 transform origin-top-right -z-0" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-gray-900"
        >
          Real Results That <span className="text-[#26B29A]">Drive Growth</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 
                         shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-10px_rgba(38,178,154,0.2)] 
                         transition-all duration-300"
            >
              <h3 className="text-4xl font-extrabold text-[#26B29A] mb-3">
                <AnimatedNumber value={item.value} />
              </h3>
              
              <p className="text-gray-700 font-black uppercase tracking-wide text-[16px]">
                {item.label}
              </p>
              
              {/* Animated decorative ring on hover */}
              <div className="absolute top-2 right-2 w-8 h-8 rounded-full border-2 border-[#26B29A]/10 
                            group-hover:scale-150 group-hover:opacity-0 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;