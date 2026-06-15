'use client'

import { useContext, useState, useEffect } from "react";
import FormLabels from "./FormLabels"
import { navSlide } from "@/contexts/navSlide";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import StepFour from "./StepFour";
import StepFive from "./StepFive";

export default function Forms() {
    const { activeStep, setActiveStep } = useContext(navSlide);
    const [Label, setLabels] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        plan: 'Arcade',
        billing: 'monthly',
        addons: []
    });
    const [error, setError] = useState({
        name: {
            isError: false,
            message1: 'this field is required',
            message2: 'minimum 3 characters'
        },
        email: {
            isError: false,
            message1: 'this field is required',
            message2: 'Invalid email address'
        },
        phone: {
            isError: false,
            message1: 'this field is required',
            message2: 'Invalid phone number'
        },
    })


    useEffect(() => {
        async function fetchData() {
            const res = await fetch('/api/label');
            const labels = await res.json();

            setLabels(labels);
        }
        fetchData();
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        let isError = false;
        let errorMessage = '';

        if (value.trim() === '') {
            isError = true;
            errorMessage = 'This field is required';
        } else if (name === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isError = true;
                errorMessage = 'Invalid email address';
            }
        } else if (name === 'phone') {
            const phoneRegex = /^\+?[\d\s-]{10,}$/;
            if (!phoneRegex.test(value)) {
                isError = true;
                errorMessage = 'Invalid phone number';
            }
        } else if (name === 'name') {
            if (value.trim().length < 3) {
                isError = true;
                errorMessage = 'Minimum 3 characters';
            }
        }

        setError({
            ...error,
            [name]: {
                ...error[name],
                isError,
                message1: errorMessage || error[name].message1,
            }
        });
    }

    const onHandler = (e) => {
        e.preventDefault();

        let hasError = false;
        const newErrorState = { ...error };

        if (activeStep === 1) {
            // Validate only step 1 fields before submitting
            ['name', 'email', 'phone'].forEach((key) => {
                const value = formData[key];
                let isError = false;
                let errorMessage = '';

                if (value.trim() === '') {
                    isError = true;
                    errorMessage = 'This field is required';
                } else if (key === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isError = true;
                        errorMessage = 'Invalid email address';
                    }
                } else if (key === 'phone') {
                    const phoneRegex = /^\+?[\d\s-]{10,}$/;
                    if (!phoneRegex.test(value)) {
                        isError = true;
                        errorMessage = 'Invalid phone number';
                    }
                } else if (key === 'name') {
                    if (value.trim().length < 3) {
                        isError = true;
                        errorMessage = 'Minimum 3 characters';
                    }
                }

                if (isError) hasError = true;

                newErrorState[key] = {
                    ...newErrorState[key],
                    isError,
                    message1: errorMessage || newErrorState[key].message1,
                };
            });

            setError(newErrorState);

            if (!hasError) {
                setActiveStep(2);
            }
        } else if (activeStep === 2) {
            // Step 2 validation is not required because there are defaults
            setActiveStep(3);
        } else if (activeStep === 3) {
            // Step 3 (Addons) has no strict validation
            setActiveStep(4);
        } else if (activeStep === 4) {
            // Step 4 (Summary) confirming the form
            setActiveStep(5);
        }
    }

    const handleBack = () => {
        setActiveStep(prev => prev - 1);
    }

        return (
            <form className="flex flex-col p-8 h-full" onSubmit={onHandler}>
                {activeStep === 1 && (
                    <>
                        <h1 className="text-3xl text-(--Blue-950) font-bold py-2 px-4">
                            Personal Info
                        </h1>
                        <p className="text-md text-(--Grey-500) font-bold px-4">
                            Please provide your name, email address, and phone number.
                        </p>
        
                        <FormLabels Label={Label} formData={formData} error={error} setError={setError} handleChange={handleChange} />
        
                        <div className="flex justify-end mt-auto mx-4 pt-8">
                            <button type="submit" className="bg-(--Blue-950) text-white py-2 px-4 rounded-lg hover:opacity-80 transition-colors duration-300 ">Next Step</button>
                        </div>
                    </>
                )}

                {activeStep === 2 && (
                    <StepTwo formData={formData} setFormData={setFormData} handleBack={handleBack} />
                )}

                {activeStep === 3 && (
                    <StepThree formData={formData} setFormData={setFormData} handleBack={handleBack} />
                )}

                {activeStep === 4 && (
                    <StepFour formData={formData} setActiveStep={setActiveStep} handleBack={handleBack} />
                )}

                {activeStep === 5 && (
                    <StepFive />
                )}
            </form>
        )
    }
