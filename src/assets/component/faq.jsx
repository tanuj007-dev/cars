import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const backgroundImage = "/images/Gemini_Generated_Image_1baab01baab01baa.png";

const faqs = [
  {
    q: "How fast are approvals?",
    a: "Most approvals happen within hours depending on lender response.",
  },
  {
    q: "How many lenders are connected?",
    a: "We work with 50+ lenders across India.",
  },
  {
    q: "Is there any setup time?",
    a: "No major setup required. You can start instantly.",
  },
  {
    q: "Can I increase ticket size?",
    a: "Yes, CarCred enables full-ticket financing to increase deal size.",
  },
];

const FAQItem = ({ item, isOpen, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? "border-[#26B29A] bg-white shadow-lg"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-6 text-left"
      >
        <span
          className={`font-semibold text-lg ${
            isOpen ? "text-[#26B29A]" : "text-gray-800"
          }`}
        >
          {item.q}
        </span>

        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown
            className={isOpen ? "text-[#26B29A]" : "text-gray-400"}
          />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="px-6 pb-6 text-gray-600 border-t pt-4">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative py-28 px-6 md:px-16 overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* DARK OVERLAY (FIX) */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="mb-4 text-white drop-shadow-lg">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-200 text-lg">
            Everything you need to know about CarCred financing.
          </p>
        </motion.div>

        {/* FAQ Cards */}
        <div className="space-y-4">
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              index={i}
              item={item}
              isOpen={openIndex === i}
              onClick={() =>
                setOpenIndex(openIndex === i ? null : i)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;