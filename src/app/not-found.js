import Link from 'next/link';
import { Oswald } from 'next/font/google';
import React from 'react';
const oswald = Oswald({
  subsets: ['latin'],
  weight: ['700'],
});

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1
        className={`${oswald.className} text-7xl font-bold tracking-wider text-[#ccff00] sm:text-8xl`}
      >
        404
      </h1>
      <h2
        className={`${oswald.className} mt-4 text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl`}
      >
        PAGE NOT FOUND
      </h2>
      <p className="mt-2 max-w-md text-sm text-gray-400">
        The route you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#ccff00] px-6 py-2.5 text-sm font-extrabold text-black transition-opacity hover:opacity-90"
      >
        Back to Workouts
      </Link>
    </div>
  );
}