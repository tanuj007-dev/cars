import { motion } from "framer-motion";

const problems = [
  "Dealer calls 5–6 banks per customer",
  "Same documents submitted multiple times",
  "3–7 day approval delays",
  "Customers lose interest & walk away"
];

export default function ProblemSection() {
  return (
    <section className="bg-black text-white py-28 px-6 md:px-16">
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="mb-16">
      The Problem Dealers Face Today
    </h2>

    <div className="grid md:grid-cols-2 gap-8 text-left">

      {[
        "Dealer calls 5–6 banks per customer",
        "Same documents submitted multiple times",
        "3–7 day approval delays",
        "20–30% buyers walk away"
      ].map((item, i) => (
        <div key={i} className="bg-[#151515] p-6 rounded-xl border border-gray-800 hover:border-teal-400 transition">
          {item}
        </div>
      ))}

    </div>
  </div>
</section>
  );
}