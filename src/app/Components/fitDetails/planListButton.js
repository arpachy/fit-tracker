"use client";

import React, { useContext } from 'react';
import { toast } from "react-toastify";

const PlanListButton = ( workout ) => {
    const { planList = [], setPlanList = () => {} } = useContext(FitContext);
    
    
    const handleReadBook = () => {

        console.log("Read Now button clicked", workout);
        setPlanList([...planList, workout]);
        toast.success(`You have added "${workout.name}" to your plan list!`);
    };
    return (
          <button className="btn btn-primary px-5 py-2 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors cursor-pointer" onClick={() => handleReadBook()}>
          Add to today&apos;s plan
        </button>  
        
    );
};

export default PlanListButton;