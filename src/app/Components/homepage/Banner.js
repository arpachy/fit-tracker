import Image from 'next/image';
import { Oswald } from 'next/font/google';
import React from 'react';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['700'],
});

const Banner = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="flex flex-col-reverse items-center justify-between gap-8 rounded-2xl border border-white/10 bg-[#14171c] px-6 py-10 sm:px-10 sm:py-12 md:flex-row md:gap-6 md:rounded-3xl md:px-12 md:py-14 lg:px-16 lg:py-16">
        {/* Left Content */}
        <div className="flex w-full flex-col items-center text-center md:w-3/5 md:items-start md:text-left">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#ccff00] sm:mb-4 sm:text-xs">
            WORKOUT LIBRARY
          </p>

          <h1
            className={`${oswald.className} mb-4 text-4xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-5xl md:mb-5 lg:text-[64px]`}
          >
            TRAIN WITH INTENT. LOG
            <span className="block">EVERY SET.</span>
          </h1>

          <p className="mb-7 max-w-[420px] text-sm leading-relaxed text-gray-400 sm:text-[15px] md:mb-8">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
            into today&apos;s plan, and watch the week&apos;s work add up.
          </p>

          <a
            href="#library"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#ccff00] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-black transition-opacity hover:opacity-90 sm:w-auto"
          >
            <span>BROWSE WORKOUTS</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </a>
        </div>

        {/* Right Image */}
        <div className="flex w-full items-center justify-center md:w-2/5 md:justify-end">
          <Image
            src="/banner.png"
            alt="Anatomy athlete performing a bicep curl on a preacher curl machine"
            width={420}
            height={420}
            className="h-auto w-56 object-contain sm:w-64 md:w-72 lg:w-[360px]"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;