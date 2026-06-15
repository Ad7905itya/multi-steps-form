'use client'

import Image from "next/image"; // Optional: agar aap next/image use kar rahe hain

export default function StepTwo({ formData, setFormData, handleBack }) {
    const { plan, billing } = formData;

    const plans = [
        { name: "Arcade", monthly: 9, yearly: 90, icon: "/assets/images/icon-arcade.svg" },
        { name: "Advanced", monthly: 12, yearly: 120, icon: "/assets/images/icon-advanced.svg" },
        { name: "Pro", monthly: 15, yearly: 150, icon: "/assets/images/icon-pro.svg" },
    ];

    return (
        <div className="flex flex-col h-full px-8">
            <h1 className="text-3xl text-(--Blue-950) font-bold py-2 px-4">
                Select your plan
            </h1>
            <p className="text-md text-(--Grey-500) font-bold px-4 mb-8">
                You have the option of monthly or yearly billing.
            </p>

            {/* Plan Cards */}
            <div className="flex flex-col md:flex-row gap-4 px-4 mb-8">
                {plans.map((p) => (
                    <div
                        key={p.name}
                        onClick={() => setFormData({ ...formData, plan: p.name })}
                        className={`flex-1 border rounded-lg p-4 cursor-pointer hover:border-(--Purple-600) transition-all ${
                            plan === p.name ? "border-(--Purple-600) bg-(--Blue-200)" : "border-(--Grey-500)"
                        }`}
                    >
                        <img src={p.icon} alt={p.name} className="mb-8 w-10 h-10" />
                        <h2 className="text-(--Blue-950) font-bold mt-2">{p.name}</h2>
                        <p className="text-(--Grey-500) text-sm">
                            ${billing === "monthly" ? `${p.monthly}/mo` : `${p.yearly}/yr`}
                        </p>
                        {billing === "yearly" && (
                            <p className="text-(--Blue-950) text-xs mt-1">2 months free</p>
                        )}
                    </div>
                ))}
            </div>

            {/* Billing Toggle Switch */}
            <div className="flex justify-center items-center bg-slate-50 p-3 rounded-lg mx-4 mb-8 gap-6">
                <span className={`text-sm font-bold ${billing === "monthly" ? "text-(--Blue-950)" : "text-(--Grey-500)"}`}>Monthly</span>
                <div 
                    className="w-10 h-5 bg-(--Blue-950) rounded-full flex items-center px-1 cursor-pointer"
                    onClick={() => setFormData({ ...formData, billing: billing === "monthly" ? "yearly" : "monthly" })}
                >
                    <div className={`w-3 h-3 bg-white rounded-full transition-transform ${billing === "yearly" ? "translate-x-5" : ""}`}></div>
                </div>
                <span className={`text-sm font-bold ${billing === "yearly" ? "text-(--Blue-950)" : "text-(--Grey-500)"}`}>Yearly</span>
            </div>

            {/* Navigation Buttons (Go Back & Next Step) */}
            <div className="flex justify-between mt-auto mx-4 pt-8">
                <button type="button" onClick={handleBack} className="text-(--Grey-500) font-bold hover:text-(--Blue-950) transition-colors">
                    Go Back
                </button>
                <button type="submit" className="bg-(--Blue-950) text-white py-2 px-4 rounded-lg hover:opacity-80 transition-colors">
                    Next Step
                </button>
            </div>
        </div>
    );
}