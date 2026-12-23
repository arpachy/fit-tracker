"use client";

import React, { useContext } from "react";
import { FitContext } from "../../../context/fitContext";
import { toast } from "react-toastify";

const PlanListButton = ({ workout }) => {
  const { planList = [], setPlanList = () => {} } = useContext(FitContext);

  const handleAddToPlan = () => {
    const alreadyExists = planList.some((item) => item.id === workout.id);
    if (alreadyExists) {
      toast.info(`"${workout.name}" is already in today's plan!`);
      return;
    }

    if (planList.length >= 5) {
      toast.error("Daily cap of 5 workouts reached!");
      return;
    }

    setPlanList((prev) => [...prev, workout]);
    toast.success(`Added "${workout.name}" to today's plan!`);
  };

  return (
    <button
      type="button"
      onClick={handleAddToPlan}
      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ccff00] px-6 py-3 text-sm font-bold text-black transition-opacity hover:opacity-90"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span>Add to today&apos;s plan</span>
    </button>
  );
};

export default PlanListButton;