'use client';

import { createContext, useState } from "react";

export const navSlide = createContext({
    activeStep: 1,
    setActiveStep: () => {},
});

export const NavSlideProvider = ({ children }) => {
    const [activeStep, setActiveStep] = useState(1);
    return (
        <navSlide.Provider value={{ activeStep, setActiveStep }}>
            {children}
        </navSlide.Provider>
    );
}