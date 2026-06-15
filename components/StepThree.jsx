'use client'

export default function StepThree({ formData, setFormData, handleBack }) {
    const { billing, addons } = formData;

    const availableAddons = [
        { id: "online", title: "Online service", desc: "Access to multiplayer games", monthly: 1, yearly: 10 },
        { id: "storage", title: "Larger storage", desc: "Extra 1TB of cloud save", monthly: 2, yearly: 20 },
        { id: "profile", title: "Customizable profile", desc: "Custom theme on your profile", monthly: 2, yearly: 20 },
    ];

    const toggleAddon = (addon) => {
        const exists = addons.find(a => a.id === addon.id);
        if (exists) {
            setFormData({ ...formData, addons: addons.filter(a => a.id !== addon.id) });
        } else {
            setFormData({ ...formData, addons: [...addons, addon] });
        }
    }

    return (
        <div className="flex flex-col h-full px-8">
            <h1 className="text-3xl text-(--Blue-950) font-bold py-2 px-4">
                Pick add-ons
            </h1>
            <p className="text-md text-(--Grey-500) font-bold px-4 mb-8">
                Add-ons help enhance your gaming experience.
            </p>

            <div className="flex flex-col gap-4 px-4 mb-8">
                {availableAddons.map((addon) => {
                    const isSelected = addons.some(a => a.id === addon.id);
                    return (
                        <div
                            key={addon.id}
                            onClick={() => toggleAddon(addon)}
                            className={`flex items-center justify-between border rounded-lg p-4 cursor-pointer hover:border-(--Purple-600) transition-all ${
                                isSelected ? "border-(--Purple-600) bg-(--Blue-200)" : "border-(--Grey-500)"
                            }`}
                        >
                            <div className="flex items-center gap-4">
                                <input type="checkbox" checked={isSelected} readOnly className="w-5 h-5 accent-(--Purple-600) cursor-pointer" />
                                <div>
                                    <h2 className="text-(--Blue-950) font-bold">{addon.title}</h2>
                                    <p className="text-(--Grey-500) text-sm">{addon.desc}</p>
                                </div>
                            </div>
                            <span className="text-(--Purple-600) text-sm font-bold">
                                +${billing === "monthly" ? `${addon.monthly}/mo` : `${addon.yearly}/yr`}
                            </span>
                        </div>
                    )
                })}
            </div>

            <div className="flex justify-between mt-auto mx-4 pt-8">
                <button type="button" onClick={handleBack} className="text-(--Grey-500) font-bold hover:text-(--Blue-950) transition-colors">Go Back</button>
                <button type="submit" className="bg-(--Blue-950) text-white py-2 px-4 rounded-lg hover:opacity-80 transition-colors">
                    Next Step
                </button>
            </div>
        </div>
    );
}