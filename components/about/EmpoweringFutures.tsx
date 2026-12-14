'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { KenteDivider, SectionBrushstroke } from '../shared/HilltopBrand';

export default function EmpoweringFutures() {
  return (
    <section className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <SectionBrushstroke color="#F4A261" opacity={0.04} className="w-[500px] -bottom-16 -left-24" flip />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-4">
          <KenteDivider count={5} color="#F4A261" />
        </div>
        <div className="mb-12">
          <h2
            className="font-serif font-extrabold text-black leading-none mb-8"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
          >
            What Working With Us<br className="hidden md:block" /> Looks Like
          </h2>
          <motion.p
            className="font-sans text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Technical and vocational training (TVET), faculty development, internships, and education abroad programs matched to your institution's goals, spanning fintech, public health, and agribusiness, with additional tracks built around the industries driving opportunity on the continent.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-x-8 gap-y-3"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Link
              href="/tvet"
              className="font-sans font-semibold text-sm uppercase tracking-[0.15em] pb-1 hover:opacity-70 transition-opacity"
              style={{ color: '#1D3160', borderBottom: '2px solid #F4A261' }}
            >
              Technical &amp; Vocational Training (TVET)
            </Link>
            <Link
              href="/education"
              className="font-sans font-semibold text-sm uppercase tracking-[0.15em] pb-1 hover:opacity-70 transition-opacity"
              style={{ color: '#1D3160', borderBottom: '2px solid #1D316040' }}
            >
              Faculty Development
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
