"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const left = [
  { src: "/images/homepage/skills_1.png", alt: "Professional working at night" },
  { src: "/images/homepage/skills_2.png", alt: "Professional in a tech environment" },
];
const right = [
  { src: "/images/homepage/skills_3.png", alt: "Professional at a workstation" },
  { src: "/images/homepage/skills_4.png", alt: "Professional using a digital interface" },
];

// Images sit side by side (never stacked) so each one stays fully visible.
function ImagePair({ images, from }: { images: typeof left; from: number }) {
  return (
    <motion.div
      className="grid grid-cols-2 gap-4 w-full lg:w-[36%]"
      initial={{ opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      {images.map((img, i) => (
        <div
          key={img.src}
          className={i === 0 ? "animate-float" : "animate-float-delay-2 mt-8"}
        >
          <Image
            src={img.src}
            alt={img.alt}
            width={350}
            height={520}
            className="w-full h-auto"
          />
        </div>
      ))}
    </motion.div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
        <ImagePair images={left} from={-60} />
        <div className="w-full lg:w-[28%] text-center">
          <h2 className="text-3xl font-bold text-[#00418d] mb-4">
            Authenticate Skills,
            <br />
            Simplify Hiring
          </h2>
          <p className="text-gray-700">
            SkillKwiz ensures professionals are evaluated accurately in their
            chosen fields. Our secure testing centers provide authenticated
            skill assessments, giving you instant access to verified
            reports—eliminating the need for lengthy technical interviews.
          </p>
        </div>
        <ImagePair images={right} from={60} />
      </div>
    </section>
  );
}
