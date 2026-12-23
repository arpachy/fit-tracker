"use client";

import React, { useContext } from "react";
import { toast } from "react-toastify";
import { FitContext } from "../../../context/fitContext";

const SavedListButton = ({ workout }) => {
  const { savedList = [], setSavedList = () => {} } = useContext(FitContext);

  const handleSave = () => {
    const alreadySaved = savedList.some((item) => item.id === workout.id);
    if (alreadySaved) {
      toast.info(`"${workout.name}" is already saved for later!`);
      return;
    }

    setSavedList((prev) => [...prev, workout]);
    toast.success(`Saved "${workout.name}" for later!`);
  };

  return (
    <button
      type="button"
      onClick={handleSave}
      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
      <span>Save for later</span>
    </button>
  );
};

export default SavedListButton;