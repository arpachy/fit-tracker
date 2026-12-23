import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Oswald } from 'next/font/google';
import workouts from '../../../../public/data.json';
  
const oswald = Oswald({
  subsets: ['latin'],
  weight: ['700'],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const Library = async () => {
  const res = await fetch(`${baseUrl}/data.json`, { cache: "no-store" });
  const workouts = await res.json();
  
  return (
    <section
      id="library"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-8">
        <h2
          className={`${oswald.className} text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl`}
        >
          THE LIBRARY
        </h2>
        <p className="mt-1 text-xs text-gray-400 sm:text-sm">
          Twelve lifts covering every major muscle group.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {workouts.map((workout) => (
          <Link
            key={workout.id}
            href={`/workout/${workout.id}`}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#14171c] transition-all hover:border-[#ccff00]/50"
          >
            {/* Card Image */}
            <div className="relative h-52 w-full overflow-hidden bg-[#1e2229] sm:h-56">
              <Image
                src={workout.image}
                alt={workout.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Card Body */}
            <div className="p-5">
              {/* Tags (CHEST, ARMS) */}
              <div className="mb-3 flex flex-wrap gap-2">
                {workout.muscleGroups?.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-[#ccff00] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title & Equipment */}
              <h3
                className={`${oswald.className} text-xl font-bold uppercase tracking-wide text-white`}
              >
                {workout.name}
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                {workout.equipment}
              </p>

              {/* Divider + Footer Meta */}
              <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-3.5 text-xs text-gray-400">
                {/* Duration */}
                <span className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                    />
                  </svg>
                  {workout.duration}
                </span>

                {/* Calories (Filled Flame) */}
                <span className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2c.5 3.5-1.5 5.5-1.5 5.5C9.5 6 8 4.5 8 4.5 5 7.5 4 11.2 4 13.5 4 18.2 7.6 22 12 22s8-3.8 8-8.5C20 8.5 16 4 12 2z" />
                  </svg>
                  {workout.caloriesBurned}
                </span>

                {/* Rating */}
                <span className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                  </svg>
                  {workout.rating}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Library;