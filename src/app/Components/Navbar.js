'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Navbar = ({ planCount = 0, savedCount = 0 }) => {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Workout', href: '/workout' },
    { name: 'My Plan', href: '/my-plan' },
  ];

  return (
    <nav className="navbar bg-base-100 shadow-sm px-2 sm:px-4 lg:px-8">
      {/* Left: Logo + Mobile Menu */}
      <div className="navbar-start gap-1">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-sm px-2 lg:hidden"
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
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-20 mt-3 w-52 p-2 shadow"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={
                      isActive
                        ? 'bg-[#ccff00] text-black font-semibold'
                        : 'font-medium'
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
          className="flex items-center gap-1.5 text-lg font-bold tracking-tight text-base-content hover:opacity-90 transition-opacity sm:gap-2.5 sm:text-xl"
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
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    isActive
                      ? 'bg-[#ccff00] text-black font-semibold'
                      : 'text-base-content hover:bg-base-200 font-medium'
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
          className="flex items-center gap-1.5 rounded-full bg-[#ccff00] px-2.5 py-1 text-xs font-semibold text-black hover:opacity-90 transition-opacity sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm"
        >
          <span>Plan</span>
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-black/15 px-1 text-[10px] font-bold sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
            {planCount}
          </span>
        </Link>

        {/* Saved badge: pill with outline/border only */}
        <Link
          href="/my-plan"
          className="flex items-center gap-1.5 rounded-full border border-base-content/30 px-2.5 py-1 text-xs font-semibold text-base-content hover:bg-base-200 transition-colors sm:gap-2 sm:px-4 sm:py-1.5 sm:text-sm"
        >
          <span>Saved</span>
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full border border-base-content/30 px-1 text-[10px] font-bold sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-xs">
            {savedCount}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;