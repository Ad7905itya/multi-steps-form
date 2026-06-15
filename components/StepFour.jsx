'use client'

export default function StepFour({ formData, setActiveStep, handleBack }) {
    const { plan, billing, addons } = formData;

    // Pricing logic
    const planPrices = {
        Arcade: { monthly: 9, yearly: 90 },
        Advanced: { monthly: 12, yearly: 120 },
        Pro: { monthly: 15, yearly: 150 },
    };

    const planPrice = planPrices[plan]?.[billing] || 0;
    const totalAddonsPrice = addons.reduce((total, addon) => total + addon[billing], 0);
    const totalPrice = planPrice + totalAddonsPrice;

    return (
        <div className="flex flex-col h-full px-8">
            <h1 className="text-3xl text-(--Blue-950) font-bold py-2 px-4 mt-2">
                Finishing up
            </h1>
            <p className="text-md text-(--Grey-500) font-medium px-4 mb-8">
                Double-check everything looks OK before confirming.
            </p>

            {/* Summary Box */}
            <div className="bg-slate-50 rounded-lg p-6 mx-4">
                <div className="flex justify-between items-center pb-6 border-b border-gray-200">
                    <div>
                        <h2 className="text-(--Blue-950) font-bold capitalize text-lg">
                            {plan} ({billing})
                        </h2>
                        <button type="button" onClick={() => setActiveStep(2)} className="text-(--Grey-500) underline hover:text-(--Purple-600) text-sm transition-colors duration-300 font-medium mt-1">
                            Change
                        </button>
                    </div>
                    <span className="text-(--Blue-950) font-bold text-lg">
                        ${planPrice}/{billing === "monthly" ? "mo" : "yr"}
                    </span>
                </div>

                {addons.length > 0 && (
                    <div className="pt-4 flex flex-col gap-4">
                        {addons.map(addon => (
                            <div key={addon.id} className="flex justify-between items-center">
                                <span className="text-(--Grey-500) text-sm font-medium">{addon.title}</span>
                                <span className="text-(--Blue-950) text-sm font-medium">
                                    +${addon[billing]}/{billing === "monthly" ? "mo" : "yr"}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center mx-4 p-6">
                <span className="text-(--Grey-500) text-sm font-medium">Total (per {billing === "monthly" ? "month" : "year"})</span>
                <span className="text-indigo-600 font-bold text-2xl">+${totalPrice}/{billing === "monthly" ? "mo" : "yr"}</span>
            </div>

            <div className="flex justify-between mt-auto mx-4 pt-8">
                <button type="button" onClick={handleBack} className="text-(--Grey-500) font-bold hover:text-(--Blue-950) transition-colors">Go Back</button>
                <button type="submit" className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-500 hover:opacity-90 transition-colors duration-300">
                    Confirm
                </button>
            </div>
        </div>
    );
}