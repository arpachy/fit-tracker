
"use client";

import React, { createContext, useState } from "react";

export const FitContext = createContext();

const FitProvider = ({ children }) => {

    const [planList, setPlanList] = useState([]);
    const [savedList, setSavedList] = useState([]);

    const sharedData = {
        planList,
        setPlanList,
        savedList,
        setSavedList,
    };

    return (
        <FitContext.Provider value={sharedData}>
            {children}
        </FitContext.Provider>
    );
};

export default FitProvider;
