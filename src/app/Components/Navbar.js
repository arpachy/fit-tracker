'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useContext } from 'react';
import { FitContext } from '../../context/fitContext';

const Navbar = () => {
  const pathname = usePathname();
  const { planList = [], savedList = [] } = useContext(FitContext);

  const planCount = planList.length;
  const savedCount = savedList.length;

  const navLinks = [
    { name: 'Workout', href: '/' },
    { name: 'My Plan', href: '/myPlan' },
  ];

  return (
    <nav className="navbar sticky top-0 z-50 border-b border-white/10 bg-[#0b132b]/95 px-2 text-white shadow-sm backdrop-blur-md sm:px-4 lg:px-8">
      {/* Left: Logo + Mobile Menu */}
      <div className="navbar-start gap-1">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-sm px-2 text-white hover:bg-white/10 lg:hidden"
          >
            <svg
              aria-label="Menu"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content rounded-box z-20 mt-3 w-52 border border-white/10 bg-[#0b132b] p-2 text-white shadow-lg"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={
                      isActive
                        ? 'bg-[#ccff00] font-semibold text-black'
                        : 'font-medium text-slate-200 hover:bg-white/10 hover:text-white'
                    }
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90 sm:gap-2.5 sm:text-xl"
        >
          <Image
            src="/logo.png"
            alt="FITLOG Logo"
            width={28}
            height={28}
            className="h-6 w-6 sm:h-7 sm:w-7"
          />
          <span>FITLOG</span>
        </Link>
      </div>

      {/* Center: Navigation Links (Desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-[#ccff00] font-semibold text-black'
                      : 'font-medium text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: Status Badges */}
      <div className="navbar-end flex items-center gap-1.5 sm:gap-2">
        {/* Plan badge: filled pill with accent background */}
        <Link
          href="/my-plan"
          className="flex items-center gap-1.5 rounded-full bg-[#ccff00] px-2.5 py-1 text-xs font-semibold text-black transition-opacity hover:opacity-90 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm"
        >
          <span>Plan</span>
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-black/15 px-1 text-[10px] font-bold sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
            {planCount}
          </span>
        </Link>

        {/* Saved badge: pill with outline/border only */}
        <Link
          href="/my-plan"
          className="flex items-center gap-1.5 rounded-full border border-white/25 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-white/10 sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm"
        >
          <span>Saved</span>
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full border border-white/25 px-1 text-[10px] font-bold sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
            {savedCount}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;