

import Image from 'next/image';
import React from 'react';
import { Oswald } from 'next/font/google';
import workouts from '../../../../public/data.json'; 
import { FitContext } from "../../../context/fitContext";
import PlanListButton from '../../Components/fitDetails/planListButton';
import SavedListButton from '../../Components/fitDetails/savedListButton';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['700'],
});

const DetailsPage = async ({ params }) => {
  const { id } = await params;
  const workout = workouts.find((item) => String(item.id) === String(id));

  if (!workout) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-gray-400">
        Workout not found.
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Side: Large Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#14171c] sm:aspect-square">
            <Image
              src={workout.image}
              alt={workout.name}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="flex flex-col lg:col-span-6">
          {/* Title */}
          <h1
            className={`${oswald.className} text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl`}
          >
            {workout.name}
          </h1>

          {/* Subtitle / Description */}
          <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
            {workout.description}
          </p>

          {/* Category Tags (muscleGroups) */}
          <div className="mt-4 flex flex-wrap gap-2">
            {workout.muscleGroups?.map((group, index) => (
              <span
                key={index}
                className="rounded-full bg-[#ccff00] px-3.5 py-1 text-xs font-extrabold text-black"
              >
                {group}
              </span>
            ))}
          </div>

          {/* Key Specs Table */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#14171c]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                EQUIPMENT
              </span>
              <span className="font-medium text-white">{workout.equipment}</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                DIFFICULTY
              </span>
              <span className="font-medium text-white">{workout.difficulty}</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                SETS
              </span>
              <span className="font-medium text-white">{workout.sets}</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                REPS
              </span>
              <span className="font-medium text-white">{workout.reps}</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                DURATION
              </span>
              <span className="font-medium text-white">{workout.duration} min</span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                CALORIES
              </span>
              <span className="font-medium text-white">
                {workout.caloriesBurned} kcal
              </span>
            </div>

            <div className="flex items-center justify-between px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                RATING
              </span>
              <span className="font-medium text-white">{workout.rating}</span>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-8">
            <h2
              className={`${oswald.className} mb-3 text-lg font-bold uppercase tracking-wide text-white`}
            >
              INSTRUCTIONS
            </h2>
            <ol className="space-y-2.5 text-sm text-gray-300">
              {workout.instructions?.map((step, index) => (
                <li key={index} className="flex gap-2.5">
                  <span className="font-bold text-gray-500">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Call-to-action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PlanListButton workout={workout} />
            <SavedListButton workout={workout} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailsPage;