"use client";

import React, { useContext } from 'react';
import { toast } from "react-toastify";

const SavedListButton = ( workout ) => {
    const { savedList  = [], setSavedList = () => {}  } = useContext(FitContext);
    
    
    const handleAddToWishlist = () => {

        console.log("Add to Wishlist button clicked", workout);
        setSavedList([...savedList, workout]);
        toast.success(`You have added "${workout.name}" to your wishlist!`);
    };
    return (
          <button className="btn btn-primary px-5 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer" onClick={() => handleAddToWishlist()}>
         Save for later
        </button>  
        
    );
};

export default SavedListButton;