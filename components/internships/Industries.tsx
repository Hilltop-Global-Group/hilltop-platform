'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import FadeIn from '../FadeIn';
import { KenteDivider, ArrowCTA } from '../shared/HilltopBrand';

const industries = [
  'Technology & Data',
  'Finance & Fintech',
  'Agribusiness & Agritech',
  'Health & Healthtech',
  'Creative & Marketing',
  'Education & Social Innovation',
];

export default function Industries() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section header with dotted Africa map beside it */}
        <FadeIn>
          <div className="flex items-start gap-8 mb-4">
            <div className="flex-1">
              <KenteDivider className="mb-6" />
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4" style={{ color: '#F4A261' }}>
                Where We Work
              </p>
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                <h2
                  className="font-serif font-extrabold text-black leading-none flex-1"
                  style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
                >
                  Industries &{' '}
                  <span style={{ color: '#F4A261' }}>Placements</span>
                </h2>
                <div className="hidden md:block w-px bg-gray-200 self-stretch flex-shrink-0" />
                <p className="font-sans text-gray-500 text-base max-w-sm leading-relaxed md:pt-1 flex-shrink-0">
                  Placements are matched based on academic background, career interests, and the capacity of each host organization to mentor, supervise, and create meaningful work for interns.
                </p>
              </div>
            </div>

            {/* Dotted Africa map: decorative, desktop only */}
            <div className="hidden lg:block flex-shrink-0 opacity-10" aria-hidden>
              <svg width="80" height="100" viewBox="0 0 100 120" fill="none">
                {/* Dotted Africa outline */}
                {Array.from({ length: 12 }).map((_, row) =>
                  Array.from({ length: 8 }).map((_, col) => {
                    const cx = 10 + col * 11;
                    const cy = 10 + row * 9;
                    // Simple bounding box clip for Africa shape
                    const inAfrica = (
                      (row >= 0 && row <= 2 && col >= 2 && col <= 5) ||
                      (row >= 3 && row <= 5 && col >= 1 && col <= 6) ||
                      (row >= 6 && row <= 8 && col >= 2 && col <= 6) ||
                      (row >= 9 && row <= 11 && col >= 3 && col <= 5)
                    );
                    return inAfrica ? (
                      <circle key={`${row}-${col}`} cx={cx} cy={cy} r="2.5" fill="#1D3160" />
                    ) : null;
                  })
                )}
              </svg>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 mb-12" />
        </FadeIn>

        {/* Current internships card */}
        <FadeIn>
          <div className="group grid md:grid-cols-2 border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative min-h-[320px] md:min-h-[420px] overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-105"
                // Photo is a tall portrait; anchor on the row of faces so nobody is cropped out
                style={{ backgroundImage: "url('/images/Ghana-photo.jpg')", backgroundPosition: 'center 64%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080f1c]/60 via-transparent to-transparent" />
            </div>
            <div className="p-8 sm:p-10 flex flex-col bg-white">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: '#F4A261' }}>
                Across Africa
              </p>
              <h3 className="font-serif font-extrabold mb-4" style={{ color: '#1D3160', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                See Current Internships
              </h3>
              <p className="font-sans text-gray-600 text-sm leading-relaxed mb-6">
                Browse the internship programs that are open now, with dates, host organizations, costs, and how to apply.
              </p>
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
                Key Industries
              </p>
              <div className="flex flex-wrap gap-2 mb-8 flex-1 content-start">
                {industries.map((industry) => (
                  <span
                    key={industry}
                    className="px-3 py-1.5 text-xs font-semibold border"
                    style={{ borderColor: '#1D316050', color: '#1D3160', backgroundColor: '#1D316008' }}
                  >
                    {industry}
                  </span>
                ))}
              </div>
              <Link
                href="/internships/current"
                className="inline-flex items-center gap-3 self-start px-8 py-3.5 font-sans font-semibold text-sm uppercase tracking-[0.15em] text-white transition-opacity duration-200 hover:opacity-80"
                style={{ backgroundColor: '#1D3160' }}
              >
                View Current Internships
                <ArrowCTA color="#ffffff" />
              </Link>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
