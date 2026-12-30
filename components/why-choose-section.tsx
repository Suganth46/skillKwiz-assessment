"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const cards = [
  {
    icon: "/images/homepage/books.gif",
    title: "Skill Library",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    icon: "/images/homepage/guard.gif",
    title: "Secure Testing",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
  },
  {
    icon: "/images/homepage/dollar.gif",
    title: "Flexible Pricing",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 text-white relative overflow-hidden">
      <img
        src="/images/homepage/why_choose_banner_2.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#000c2a]/60" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="bg-white rounded-lg p-6 text-black shadow-lg text-center"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <img
                src={card.icon}
                alt=""
                aria-hidden="true"
                className="w-20 h-20 mx-auto mb-4 rounded-full"
              />
              <h3 className="text-[#00418d] text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-gray-700 text-sm">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
