import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0a0c0e]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        {/* Left: Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <Image
            src="/logo.png"
            alt="FITLOG Logo"
            width={24}
            height={24}
            className="h-5 w-5 sm:h-6 sm:w-6"
          />
          <span>FITLOG</span>
        </Link>

        {/* Right: Copyright */}
        <p className="text-xs text-gray-500 sm:text-sm">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
};

export default Footer;