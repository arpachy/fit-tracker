"use client";
import { useSearchParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Oswald } from "next/font/google";
import { toast } from "react-toastify";
import { FitContext } from "../../context/fitContext";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["700"],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const MyPlanPage = () => {
  const {
    planList = [],
    setPlanList = () => {},
    savedList = [],
    setSavedList = () => {},
  } = useContext(FitContext);

const searchParams = useSearchParams();
const tabFromUrl = searchParams.get("tab");
const [activeTab, setActiveTab] = useState("plan");

const currentTab =
  tabFromUrl === "saved" ? "saved" : tabFromUrl === "plan" ? "plan" : activeTab;



  const [sortBy, setSortBy] = useState("duration");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const rawList = currentTab === "plan" ? planList : savedList;

  const totalExercises = rawList.length;
  const totalMinutes = rawList.reduce(
    (sum, item) => sum + Number(item.duration || 0),
    0
  );
  const totalCalories = rawList.reduce(
    (sum, item) => sum + Number(item.caloriesBurned || 0),
    0
  );

  // Sorting
  const displayedList = [...rawList].sort((a, b) => {
    if (sortBy === "duration") return Number(b.duration || 0) - Number(a.duration || 0);
    if (sortBy === "calories")
      return Number(b.caloriesBurned || 0) - Number(a.caloriesBurned || 0);
    if (sortBy === "rating") return Number(b.rating || 0) - Number(a.rating || 0);
    return 0;
  });

  const handleMarkAsDone = (workout) => {
    setPlanList((prev) => prev.filter((item) => item.id !== workout.id));
    toast.success(`Completed "${workout.name}"!`);
  };

  const handleRemove = (workout) => {
    if (activeTab === "plan") {
      setPlanList((prev) => prev.filter((item) => item.id !== workout.id));
      toast.info(`Removed "${workout.name}" from today's plan.`);
    } else {
      setSavedList((prev) => prev.filter((item) => item.id !== workout.id));
      toast.info(`Removed "${workout.name}" from saved.`);
    }
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <h1
          className={`${oswald.className} text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl`}
        >
          MY PLAN
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Cap of five lifts for today. Finish them, then load more.
        </p>
      </div>

      {/* Metrics Summary Row */}
      <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#14171c] sm:grid-cols-3">
        <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
          <p className="text-xs font-medium text-gray-400">Exercises</p>
          <p className={`${oswald.className} mt-1 text-3xl font-bold text-[#ccff00]`}>
            {totalExercises}
          </p>
        </div>

        <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
          <p className="text-xs font-medium text-gray-400">Minutes</p>
          <p className={`${oswald.className} mt-1 text-3xl font-bold text-white`}>
            {totalMinutes}
          </p>
        </div>

        <div className="p-6">
          <p className="text-xs font-medium text-gray-400">Calories</p>
          <p className={`${oswald.className} mt-1 text-3xl font-bold text-white`}>
            {totalCalories}
          </p>
        </div>
      </div>

      {/* Tabs + Sort Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-white/10 bg-[#14171c] p-1">
          <button
            type="button"
            onClick={() => setActiveTab("plan")}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === "plan"
                ? "bg-[#222a3a] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Today&apos;s Plan
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("saved")}
            className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === "saved"
                ? "bg-[#222a3a] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Saved
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400 sm:text-sm">
          <span>Sort By</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="cursor-pointer rounded-lg border border-white/10 bg-[#14171c] px-3 py-1.5 text-white outline-none focus:border-[#ccff00]/60"
          >
            <option value="duration">Duration</option>
            <option value="calories">Calories</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {/* Content Area */}
      <div className="mt-6">
        {loading ? (
          <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-white/10 bg-[#14171c]/50 text-sm text-gray-400">
            Loading workouts…
          </div>
        ) : displayedList.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#14171c]/40 px-4 py-12 text-center">
            <h2
              className={`${oswald.className} text-xl font-bold uppercase tracking-wide text-white`}
            >
              NOTHING HERE YET
            </h2>
            <p className="mt-2 max-w-sm text-sm text-gray-400">
              Browse the library and add a lift to get today moving.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#ccff00] px-6 py-2.5 text-xs font-extrabold text-black transition-opacity hover:opacity-90 sm:text-sm"
            >
              Go to workouts
            </Link>
          </div>
        ) : (
          /* Workout Cards List */
          <div className="space-y-4">
            {displayedList.map((workout) => (
              <div
                key={workout.id}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#14171c] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Left: Thumbnail + Info */}
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-black/40">
                    <Image
                      src={workout.image}
                      alt={workout.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3
                      className={`${oswald.className} text-lg font-bold uppercase tracking-wide text-white`}
                    >
                      {workout.name}
                    </h3>
                    <p className="text-xs text-gray-400">{workout.equipment}</p>

                    {/* Stats Row */}
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-gray-300">
                      <span className="inline-flex items-center gap-1">
                        <span className="text-[#ccff00]">⏱</span> {workout.duration} min
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="text-[#ccff00]">🔥</span> {workout.caloriesBurned} kcal
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="text-[#ccff00]">★</span> {workout.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                  <Link
                    href={`/workout/${workout.id}`}
                    className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/5"
                  >
                    View Details
                  </Link>

                  {activeTab === "plan" && (
                    <button
                      type="button"
                      onClick={() => handleMarkAsDone(workout)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#ccff00] px-4 py-2 text-xs font-bold text-black transition-opacity hover:opacity-90"
                    >
                      <span>✓</span>
                      <span>Mark as Done</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemove(workout)}
                    aria-label="Remove workout"
                    className="cursor-pointer rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyPlanPage;